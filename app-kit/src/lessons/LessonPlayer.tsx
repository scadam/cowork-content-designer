/**
 * LessonPlayer plays one lesson from the catalogue and records the result.
 *
 * - Loads the player spec through LearningData.getPlayerSpec (the SharePoint connector).
 * - Mounts the bundled content-designer-player module into a fresh element and destroys
 *   it on unmount, so React never touches the player's shadow root.
 * - Passes the learner and the saved resume state to the player.
 * - Records progress in "Learning records":
 *     Started    one row on the learner's first activity (recordStarted, default on);
 *                'state' events update its resume data, at most once per stateDebounceMs
 *     Completed, Passed or Failed
 *                one row when the lesson completes. A Started row from the same attempt
 *                is updated in place, so every attempt ends as a single row.
 * - Fills its parent. Give the parent a height (a full-screen dialog, or 100dvh) and use
 *   frame="portrait" for a centred 9:16 box or frame="landscape" for 16:9.
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { mountLesson } from './content-designer-player.js';
import type { LessonHandle } from './content-designer-player.js';
import type { LearningData } from './learningData';
import type {
  AnswerEntry,
  CatalogueItem,
  DeviceKind,
  Learner,
  LearningRecord,
  LessonEvent,
  LessonEventOf,
  RecordStatus,
} from './types';

export interface LessonPlayerProps {
  item: CatalogueItem;
  learner: Learner;
  data: LearningData;
  /** The `resume` value of the learner's Started row for this lesson version, if any. */
  resume?: unknown;
  /** The learner's Started row for this lesson version, so it is updated instead of adding a new row. */
  startedRecord?: LearningRecord;
  /** Add a Started row when the learner begins. Default true. Needed to resume in a later session. */
  recordStarted?: boolean;
  /** 'none' plays without recording anything (useful for previews). Default 'host'. */
  tracking?: 'host' | 'none';
  orientation?: 'auto' | 'portrait' | 'landscape';
  startPart?: string;
  /** 'fill' (default) fills the parent; 'portrait' fits a 9:16 box; 'landscape' fits 16:9. */
  frame?: 'fill' | 'portrait' | 'landscape';
  /** Minimum gap between resume-state saves, in milliseconds. Default 4000. */
  stateDebounceMs?: number;
  /** Pause the lesson when the app goes to the background. Default true. */
  pauseWhenHidden?: boolean;
  onEvent?: (event: LessonEvent) => void;
  /** Called with each resume state as it is saved (debounced). */
  onState?: (state: unknown) => void;
  onRecordSaved?: (record: LearningRecord) => void;
  onError?: (error: unknown) => void;
}

type Loaded = { key: string; spec: object } | { key: string; failed: true; status?: number };

export function LessonPlayer(props: LessonPlayerProps) {
  const { item, data, learner, frame = 'fill' } = props;
  const latest = useRef(props);
  useLayoutEffect(() => {
    latest.current = props;
  });

  const outerRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const controls = useRef<{ handle?: LessonHandle; flush?: () => void; retry?: () => void }>({});
  const [reload, setReload] = useState(0);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [mountFailedKey, setMountFailedKey] = useState<string | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);

  const loadKey = `${item.lessonId}@${item.version}#${reload}`;
  const current = loaded && loaded.key === loadKey ? loaded : null;
  const spec = current && 'spec' in current ? current.spec : undefined;
  const learnerKey = `${learner.id}|${learner.name}`;

  // Fetch the player spec (cached by the adapter).
  useEffect(() => {
    let alive = true;
    data.getPlayerSpec(latest.current.item).then(
      (result) => {
        if (alive) setLoaded({ key: loadKey, spec: result });
      },
      (error: unknown) => {
        if (!alive) return;
        setLoaded({ key: loadKey, failed: true, status: errorStatus(error) });
        notifyError(latest.current, 'getPlayerSpec', error);
      },
    );
    return () => {
      alive = false;
    };
  }, [data, loadKey]);

  // Mount the player once the spec is here; destroy it on unmount or when the lesson changes.
  useEffect(() => {
    const outer = hostRef.current;
    if (!spec || !outer) return undefined;
    const p = latest.current;
    const el = document.createElement('div');
    el.style.width = '100%';
    el.style.height = '100%';
    outer.appendChild(el);
    const recorder = createRecorder(
      latest,
      () => setSaveFailed(true),
      () => setSaveFailed(false),
    );
    let handle: LessonHandle;
    try {
      handle = mountLesson(el, spec, {
        learner: { id: p.learner.id, name: p.learner.name },
        resume: p.resume,
        tracking: p.tracking ?? 'host',
        orientation: p.orientation ?? 'auto',
        startPart: p.startPart,
        onEvent: (event) => recorder.handle(event),
      });
    } catch (error) {
      el.remove();
      notifyError(p, 'mountLesson', error);
      void Promise.resolve().then(() => setMountFailedKey(loadKey));
      return undefined;
    }
    controls.current = { handle, flush: recorder.flush, retry: recorder.retry };
    return () => {
      recorder.flush();
      controls.current = {};
      handle.destroy();
      el.remove();
    };
  }, [spec, learnerKey, loadKey]);

  // Phones: pause and save when the app goes to the background.
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState !== 'hidden') return;
      if (latest.current.pauseWhenHidden ?? true) controls.current.handle?.pause();
      controls.current.flush?.();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const box = useFittedBox(outerRef, frame === 'portrait' ? 9 / 16 : frame === 'landscape' ? 16 / 9 : undefined);
  const loading = current === null;
  const failedStatus = current && 'failed' in current ? (current.status ?? 0) : undefined;
  const mountFailed = mountFailedKey === loadKey;

  return (
    <div ref={outerRef} style={{ ...styles.root, background: frame === 'fill' ? 'transparent' : '#1f1f1f' }}>
      <div
        ref={hostRef}
        aria-busy={loading || undefined}
        style={frame === 'fill' ? styles.fill : box ? { width: box.width, height: box.height, flex: 'none' } : styles.hidden}
      />
      {loading ? (
        <p role="status" style={styles.panel}>
          Loading lesson…
        </p>
      ) : null}
      {failedStatus !== undefined || mountFailed ? (
        <div role="alert" style={styles.panel}>
          <p style={styles.message}>{mountFailed ? 'This lesson could not be shown.' : loadMessage(failedStatus)}</p>
          <button
            type="button"
            style={styles.button}
            onClick={() => {
              setMountFailedKey(null);
              setReload((n) => n + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : null}
      {saveFailed ? (
        <div role="alert" style={styles.saveBar}>
          <span>Your progress has not been saved yet.</span>
          <button type="button" style={styles.smallButton} onClick={() => controls.current.retry?.()}>
            Try again
          </button>
        </div>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Recording

interface Recorder {
  handle(event: LessonEvent): void;
  flush(): void;
  retry(): void;
}

const MAX_ANSWERS = 200;

function createRecorder(
  latest: { readonly current: LessonPlayerProps },
  onSaveFailed: () => void,
  onSaveOk: () => void,
): Recorder {
  const started = latest.current.startedRecord;
  let row: LearningRecord | undefined = started?.status === 'Started' && started.itemId ? started : undefined;
  let answers: AnswerEntry[] = row?.answers ? [...row.answers] : [];
  let creating = false;
  let finished = false;
  let attempt: number | undefined;
  let score: number | undefined;
  let pendingState: { value: unknown } | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let lastCompletion: { key: string; at: number } | undefined;
  let queue: Promise<void> = Promise.resolve();
  let failedTask: (() => Promise<void>) | undefined;
  let failing = false;
  let warnedNoEmail = false;

  function canSave(): boolean {
    const p = latest.current;
    if ((p.tracking ?? 'host') !== 'host') return false;
    if (p.learner.email.trim()) return true;
    if (!warnedNoEmail) console.warn('[lessons] no learner email, so progress is not saved');
    warnedNoEmail = true;
    return false;
  }

  /** Saves run one at a time, in order, so an update never overtakes the create it depends on. */
  function run(task: () => Promise<void>): void {
    queue = queue.then(task).then(
      () => {
        if (failing) {
          failing = false;
          onSaveOk();
        }
      },
      (error: unknown) => {
        failedTask = task;
        failing = true;
        notifyError(latest.current, 'saveRecord', error);
        onSaveFailed();
      },
    );
  }

  function base(status: RecordStatus): LearningRecord {
    const { learner, item } = latest.current;
    return {
      learnerName: learner.name || learner.email,
      learnerEmail: learner.email,
      lessonId: item.lessonId,
      version: item.version,
      status,
      device: detectDevice(),
      answers: [...answers],
    };
  }

  function ensureStarted(): void {
    if (row || creating || finished || !(latest.current.recordStarted ?? true) || !canSave()) return;
    creating = true;
    run(async () => {
      creating = true;
      try {
        row = await latest.current.data.saveRecord(base('Started'));
        latest.current.onRecordSaved?.(row);
      } finally {
        creating = false;
      }
    });
  }

  function saveState(): void {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
    const pending = pendingState;
    if (!pending) return;
    pendingState = undefined;
    try {
      latest.current.onState?.(pending.value);
    } catch (error) {
      notifyError(latest.current, 'onState', error);
    }
    if (finished || (!row && !creating) || !canSave()) return;
    run(async () => {
      if (finished || !row || row.status !== 'Started') return;
      row = await latest.current.data.saveRecord({
        ...row,
        answers: [...answers],
        resume: pending.value,
        device: detectDevice(),
      });
    });
  }

  function complete(event: LessonEventOf<'completed'>): void {
    const key = `${event.status}|${event.score ?? ''}|${attempt ?? ''}`;
    const now = Date.now();
    if (lastCompletion && lastCompletion.key === key && now - lastCompletion.at < 5000) return;
    lastCompletion = { key, at: now };
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
    pendingState = undefined;
    finished = true;
    if (!canSave()) return;
    const status: RecordStatus =
      event.status === 'passed' ? 'Passed' : event.status === 'failed' ? 'Failed' : 'Completed';
    const result = {
      status,
      score: event.score ?? score,
      attempts: attempt ?? 1,
      seconds: Math.max(0, Math.round(event.seconds)),
      answers: [...answers],
    };
    answers = [];
    // The Started row this attempt ends, decided once so a retry updates the same row.
    let target: LearningRecord | undefined | null = null;
    run(async () => {
      if (target === null) {
        target = row && row.status === 'Started' ? row : undefined;
        row = undefined;
      }
      const saved = await latest.current.data.saveRecord({
        ...(target ?? base(status)),
        ...result,
        completedOn: new Date().toISOString(),
        resume: undefined,
        device: detectDevice(),
      });
      latest.current.onRecordSaved?.(saved);
    });
  }

  function handle(event: LessonEvent): void {
    if (typeof event !== 'object' || event === null || typeof event.type !== 'string') return;
    switch (event.type) {
      case 'ready':
        if (event.lesson.id && event.lesson.id !== latest.current.item.lessonId) {
          console.warn('[lessons] the player spec has a different lesson id from the catalogue row');
        }
        break;
      case 'progress':
        ensureStarted();
        break;
      case 'answered':
        answers.push({
          question: event.question,
          response: event.response,
          correct: event.correct,
          ...(event.objective ? { objective: event.objective } : {}),
          at: new Date().toISOString(),
        });
        if (answers.length > MAX_ANSWERS) answers = answers.slice(-MAX_ANSWERS);
        ensureStarted();
        break;
      case 'scored':
        attempt = event.attempt;
        score = event.score;
        ensureStarted();
        break;
      case 'state':
        pendingState = { value: event.state };
        ensureStarted();
        if (timer === undefined) timer = setTimeout(saveState, Math.max(500, latest.current.stateDebounceMs ?? 4000));
        break;
      case 'completed':
        complete(event);
        break;
    }
    try {
      latest.current.onEvent?.(event);
    } catch (error) {
      notifyError(latest.current, 'onEvent', error);
    }
  }

  function retry(): void {
    const task = failedTask;
    failedTask = undefined;
    if (task) run(task);
  }

  return { handle, flush: saveState, retry };
}

// ---------------------------------------------------------------------------
// Helpers

function notifyError(props: LessonPlayerProps, operation: string, error: unknown): void {
  // Name and HTTP status only: connector errors can carry personal data.
  console.error('[lessons] LessonPlayer', { operation, error: errorName(error), status: errorStatus(error) });
  try {
    props.onError?.(error);
  } catch {
    // A failing host callback must not break the player.
  }
}

function errorName(error: unknown): string {
  return error instanceof Error ? error.name : typeof error;
}

function errorStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) return undefined;
  const status = (error as { status?: unknown }).status;
  return typeof status === 'number' ? status : undefined;
}

function loadMessage(status: number | undefined): string {
  if (status === 401 || status === 403) return "You don't have access to this lesson's files in SharePoint.";
  if (status === 404) return "This lesson's file wasn't found in SharePoint. It may have moved or been retired.";
  if (status === 429) return 'SharePoint is busy. Try again in a minute.';
  return 'This lesson could not be loaded.';
}

/** A best guess for the Device column. */
function detectDevice(): DeviceKind {
  if (typeof navigator === 'undefined') return 'Desktop';
  const ua = navigator.userAgent || '';
  const hints = (navigator as Navigator & { userAgentData?: { mobile?: boolean } }).userAgentData;
  if (/iPad|Tablet|PlayBook|Silk|Kindle/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) {
    return 'Tablet';
  }
  if (hints?.mobile || /Mobi|iPhone|iPod|Windows Phone/i.test(ua)) return 'Phone';
  if (/Android/i.test(ua)) return 'Tablet';
  if (typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches) {
    return Math.min(screen.width, screen.height) < 600 ? 'Phone' : 'Tablet';
  }
  return 'Desktop';
}

/** The largest box of the given width / height ratio that fits the element. */
function useFittedBox(
  ref: { readonly current: HTMLElement | null },
  ratio: number | undefined,
): { width: number; height: number } | null {
  const [box, setBox] = useState<{ width: number; height: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !ratio || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => {
      const { width, height } = el.getBoundingClientRect();
      const fitted = Math.floor(Math.min(width, height * ratio));
      setBox((old) =>
        old && old.width === fitted && old.height === Math.floor(fitted / ratio)
          ? old
          : { width: fitted, height: Math.floor(fitted / ratio) },
      );
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, ratio]);
  return ratio ? box : null;
}

const styles = {
  root: {
    position: 'relative',
    width: '100%',
    height: '100%',
    minHeight: 0,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fill: { width: '100%', height: '100%' },
  hidden: { width: 0, height: 0, overflow: 'hidden' },
  panel: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    maxWidth: 'min(90%, 420px)',
    margin: 0,
    padding: '16px 20px',
    borderRadius: 8,
    background: '#ffffff',
    color: '#242424',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.16)',
    textAlign: 'center',
    font: 'inherit',
  },
  message: { margin: '0 0 12px' },
  button: {
    minHeight: 44,
    padding: '0 20px',
    border: 'none',
    borderRadius: 6,
    background: '#0067B8',
    color: '#ffffff',
    font: 'inherit',
    fontWeight: 600,
    cursor: 'pointer',
  },
  saveBar: {
    position: 'absolute',
    left: 8,
    right: 8,
    top: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: '8px 12px',
    borderRadius: 6,
    background: '#FFF4CE',
    color: '#242424',
    boxShadow: '0 1px 4px rgba(0, 0, 0, 0.16)',
    font: 'inherit',
    fontSize: 14,
  },
  smallButton: {
    flex: 'none',
    minHeight: 36,
    padding: '0 12px',
    border: '1px solid #8A8A8A',
    borderRadius: 6,
    background: '#ffffff',
    color: '#242424',
    font: 'inherit',
    cursor: 'pointer',
  },
} satisfies Record<string, CSSProperties>;
