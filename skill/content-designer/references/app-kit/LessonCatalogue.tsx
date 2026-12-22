/**
 * LessonCatalogue: a phone-first list of published lessons. Each card shows the poster,
 * title, format, minutes and a badge from the learner's own records. Selecting a card
 * opens the lesson full screen (a modal <dialog>) in LessonPlayer.
 *
 *   <LessonCatalogue data={learningData} />
 *
 * Styling is plain inline styles; no UI library. Pass `learner` if your app already
 * knows who is signed in; otherwise the catalogue asks data.getCurrentLearner().
 */
import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { LessonPlayer } from './LessonPlayer';
import type { LearningData } from './learningData';
import type { CatalogueItem, Learner, LearningRecord } from './types';

export interface LessonCatalogueProps {
  data: LearningData;
  /** The signed-in learner. If omitted, data.getCurrentLearner() is used. */
  learner?: Learner;
  /** Heading above the list. Default "Learning". */
  heading?: string;
  /** Add a Started row when a learner begins a lesson, so they can resume later. Default true. */
  recordStarted?: boolean;
  /** Accent colour for links and buttons. Default #0067B8. */
  accentColor?: string;
  onRecordSaved?: (record: LearningRecord) => void;
}

type Tone = 'passed' | 'done' | 'failed' | 'active';
interface Progress {
  badge?: { label: string; tone: Tone };
  /** The learner's open (Started) row for this version, if any. */
  started?: LearningRecord;
  action: string;
}

const NO_LEARNER: Learner = { id: '', name: '', email: '' };

export function LessonCatalogue({
  data,
  learner: learnerProp,
  heading = 'Learning',
  recordStarted = true,
  accentColor = '#0067B8',
  onRecordSaved,
}: LessonCatalogueProps) {
  const headingId = useId();
  const [resolved, setResolved] = useState<{ learner?: Learner; failed?: boolean }>({});
  const [lessonsKey, setLessonsKey] = useState(0);
  const [lessons, setLessons] = useState<{ key: number; items?: CatalogueItem[]; status?: number } | null>(null);
  const [recordsKey, setRecordsKey] = useState(0);
  const [records, setRecords] = useState<{ email: string; items?: LearningRecord[]; failed?: boolean } | null>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<{ item: CatalogueItem; started?: LearningRecord } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const learner = learnerProp ?? resolved.learner;
  const learnerMissing = !learnerProp && (resolved.failed === true || !data.getCurrentLearner);
  const learnerReady = learner !== undefined || learnerMissing;
  const email = learner?.email.trim() ?? '';

  // Who is signed in, when the app did not say.
  useEffect(() => {
    if (learnerProp || !data.getCurrentLearner) return undefined;
    let alive = true;
    data.getCurrentLearner().then(
      (value) => {
        if (alive) setResolved({ learner: value });
      },
      (error: unknown) => {
        if (!alive) return;
        setResolved({ failed: true });
        logError('getCurrentLearner', error);
      },
    );
    return () => {
      alive = false;
    };
  }, [data, learnerProp]);

  // Published lessons.
  useEffect(() => {
    let alive = true;
    const key = lessonsKey;
    data.listLessons().then(
      (items) => {
        if (alive) setLessons({ key, items });
      },
      (error: unknown) => {
        if (!alive) return;
        setLessons({ key, status: errorStatus(error) ?? 0 });
        logError('listLessons', error);
      },
    );
    return () => {
      alive = false;
    };
  }, [data, lessonsKey]);

  // The learner's own records, for badges and resume.
  useEffect(() => {
    if (!email) return undefined;
    let alive = true;
    const refresh = recordsKey;
    data.getMyRecords(email).then(
      (items) => {
        if (alive) setRecords({ email, items });
      },
      (error: unknown) => {
        if (!alive) return;
        setRecords((old) => (refresh > 0 && old?.email === email ? old : { email, failed: true }));
        logError('getMyRecords', error);
      },
    );
    return () => {
      alive = false;
    };
  }, [data, email, recordsKey]);

  const myRecords = records && records.email === email ? (records.items ?? []) : [];
  const loadingLessons = lessons === null || (lessons.key !== lessonsKey && !lessons.items);
  const lessonsFailed = lessons !== null && lessons.key === lessonsKey && lessons.status !== undefined;
  const items = lessons?.items ?? [];
  const visible = filterLessons(items, query);

  function openLesson(item: CatalogueItem, started: LearningRecord | undefined, opener: HTMLElement) {
    openerRef.current = opener;
    setOpen({ item, started });
  }

  function closeLesson() {
    setOpen(null);
    setRecordsKey((n) => n + 1);
    const opener = openerRef.current;
    if (opener) requestAnimationFrame(() => opener.focus());
  }

  function recordSaved(record: LearningRecord) {
    setRecords((old) =>
      old && old.email === email ? { email, items: upsert(old.items ?? [], record) } : { email, items: [record] },
    );
    onRecordSaved?.(record);
  }

  return (
    <section aria-labelledby={headingId} style={s.page}>
      <div style={s.header}>
        <h2 id={headingId} style={s.heading}>
          {heading}
        </h2>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search lessons"
          aria-label="Search lessons"
          style={s.search}
        />
      </div>

      {learnerMissing ? (
        <p role="status" style={s.note}>
          We couldn't tell who is signed in, so your progress won't be saved.
        </p>
      ) : null}
      {records?.failed && records.email === email ? (
        <p role="status" style={s.note}>
          We couldn't load your progress, so some badges may be missing.
        </p>
      ) : null}
      {loadingLessons ? (
        <p role="status" style={s.note}>
          Loading lessons…
        </p>
      ) : null}
      {lessonsFailed ? (
        <div role="alert" style={s.alert}>
          <p style={s.alertText}>{listMessage(lessons?.status)}</p>
          <button
            type="button"
            style={{ ...s.button, background: accentColor }}
            onClick={() => setLessonsKey((n) => n + 1)}
          >
            Try again
          </button>
        </div>
      ) : null}
      {lessons?.items && visible.length === 0 ? (
        <p style={s.note}>{query.trim() ? `No lessons match "${query.trim()}".` : 'No lessons have been published yet.'}</p>
      ) : null}

      <ul role="list" style={s.grid}>
        {visible.map((item) => (
          <li key={`${item.lessonId}@${item.version}`} style={s.cell}>
            <LessonCard
              item={item}
              data={data}
              progress={progressFor(item, myRecords)}
              accent={accentColor}
              disabled={!learnerReady}
              onOpen={openLesson}
            />
          </li>
        ))}
      </ul>

      {open ? (
        <PlayerDialog
          item={open.item}
          started={open.started}
          learner={learner ?? NO_LEARNER}
          data={data}
          recordStarted={recordStarted}
          accent={accentColor}
          onClose={closeLesson}
          onRecordSaved={recordSaved}
        />
      ) : null}
    </section>
  );
}

function LessonCard({
  item,
  data,
  progress,
  accent,
  disabled,
  onOpen,
}: {
  item: CatalogueItem;
  data: LearningData;
  progress: Progress;
  accent: string;
  disabled: boolean;
  onOpen: (item: CatalogueItem, started: LearningRecord | undefined, opener: HTMLElement) => void;
}) {
  const meta = [item.format, minutesText(item.minutes), item.narrated ? 'Narrated' : undefined]
    .filter(Boolean)
    .join(' · ');
  const label = `${progress.action}: ${item.title}${progress.badge ? ` (${progress.badge.label})` : ''}`;
  return (
    <button
      type="button"
      style={s.card}
      disabled={disabled}
      aria-label={label}
      onClick={(event) => onOpen(item, progress.started, event.currentTarget)}
    >
      <span style={s.posterFrame}>
        <Poster data={data} item={item} />
        {progress.badge ? (
          <span style={{ ...s.badge, ...BADGE_TONES[progress.badge.tone] }}>{progress.badge.label}</span>
        ) : null}
      </span>
      <span style={s.cardBody}>
        <span style={s.title}>{item.title}</span>
        {meta ? <span style={s.meta}>{meta}</span> : null}
        {item.summary ? <span style={s.summary}>{item.summary}</span> : null}
        <span style={{ ...s.action, color: accent }}>{progress.action}</span>
      </span>
    </button>
  );
}

/** Loads the poster through the connector when the card scrolls into view. */
function Poster({ data, item }: { data: LearningData; item: CatalogueItem }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [poster, setPoster] = useState<{ key: string; src: string } | null>(null);
  const key = `${item.lessonId}@${item.version}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !data.getPoster) return undefined;
    let alive = true;
    const load = () => {
      data.getPoster?.(item, 'landscape').then(
        (src) => {
          if (alive && src) setPoster({ key, src });
        },
        () => undefined,
      );
    };
    if (typeof IntersectionObserver === 'undefined') {
      load();
      return () => {
        alive = false;
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        load();
      },
      { rootMargin: '200px' },
    );
    observer.observe(el);
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [data, item, key]);

  const src = poster && poster.key === key ? poster.src : undefined;
  return (
    <span ref={ref} style={s.poster}>
      {src ? (
        <img src={src} alt="" style={s.posterImage} />
      ) : (
        <span style={s.posterFallback}>{item.format ?? 'Lesson'}</span>
      )}
    </span>
  );
}

/** Full-screen modal: the rest of the page is inert while it is open; the Lessons button or Esc closes it. */
function PlayerDialog({
  item,
  started,
  learner,
  data,
  recordStarted,
  accent,
  onClose,
  onRecordSaved,
}: {
  item: CatalogueItem;
  started?: LearningRecord;
  learner: Learner;
  data: LearningData;
  recordStarted: boolean;
  accent: string;
  onClose: () => void;
  onRecordSaved: (record: LearningRecord) => void;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    if (!dialog.open) {
      try {
        dialog.showModal();
      } catch {
        dialog.setAttribute('open', '');
      }
    }
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={item.title}
      style={s.dialog}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div style={s.dialogFrame}>
        <div style={s.bar}>
          <button type="button" style={{ ...s.back, color: accent }} onClick={onClose}>
            ‹ Lessons
          </button>
          <span style={s.barTitle}>{item.title}</span>
        </div>
        <div style={s.stage}>
          <LessonPlayer
            key={`${item.lessonId}@${item.version}`}
            item={item}
            learner={learner}
            data={data}
            resume={started?.resume}
            startedRecord={started}
            recordStarted={recordStarted}
            onRecordSaved={onRecordSaved}
          />
        </div>
      </div>
    </dialog>
  );
}

// ---------------------------------------------------------------------------
// Helpers

function progressFor(item: CatalogueItem, records: LearningRecord[]): Progress {
  const mine = records.filter((r) => r.lessonId.toLowerCase() === item.lessonId.toLowerCase());
  const thisVersion = mine.filter((r) => r.version === item.version);
  const latest = thisVersion[0];
  const started = latest?.status === 'Started' ? latest : undefined;
  const again = started ? 'Resume' : 'Play again';
  if (thisVersion.some((r) => r.status === 'Passed')) return { badge: { label: 'Passed', tone: 'passed' }, started, action: again };
  if (thisVersion.some((r) => r.status === 'Completed')) {
    return { badge: { label: 'Completed', tone: 'done' }, started, action: again };
  }
  if (started) return { badge: { label: 'In progress', tone: 'active' }, started, action: 'Resume' };
  if (latest?.status === 'Failed') return { badge: { label: 'Not passed yet', tone: 'failed' }, action: 'Try again' };
  if (mine.some((r) => r.status === 'Passed' || r.status === 'Completed')) {
    return { badge: { label: 'Done (earlier version)', tone: 'done' }, action: 'Start' };
  }
  return { action: 'Start' };
}

function filterLessons(items: CatalogueItem[], query: string): CatalogueItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return items;
  return items.filter((item) => {
    const haystack = [item.title, item.summary, item.format ?? '', item.audience, ...item.topics].join(' ').toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

function upsert(records: LearningRecord[], record: LearningRecord): LearningRecord[] {
  const rest = record.itemId ? records.filter((r) => r.itemId !== record.itemId) : records;
  return [record, ...rest];
}

function minutesText(minutes: number | undefined): string | undefined {
  if (minutes === undefined || minutes <= 0) return undefined;
  return minutes < 1 ? 'Under 1 min' : `${Math.round(minutes)} min`;
}

function errorStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) return undefined;
  const status = (error as { status?: unknown }).status;
  return typeof status === 'number' ? status : undefined;
}

function logError(operation: string, error: unknown): void {
  // HTTP status only: connector errors can carry personal data.
  console.error('[lessons] LessonCatalogue', { operation, status: errorStatus(error) });
}

function listMessage(status: number | undefined): string {
  if (status === 401 || status === 403) return "You don't have access to the learning catalogue in SharePoint.";
  if (status === 404) return 'The learning catalogue was not found in SharePoint.';
  if (status === 429) return 'SharePoint is busy. Try again in a minute.';
  return "We couldn't load the lessons.";
}

const BADGE_TONES: Record<Tone, CSSProperties> = {
  passed: { background: '#DFF6DD', color: '#0E5C0E' },
  done: { background: '#EBF3FC', color: '#005A9E' },
  failed: { background: '#FDE7E9', color: '#A80000' },
  active: { background: '#FFF4CE', color: '#5C4300' },
};

const s = {
  page: { boxSizing: 'border-box', width: '100%', maxWidth: 1200, margin: '0 auto', padding: 16, color: '#242424' },
  header: { display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 },
  heading: { margin: 0, fontSize: 24, lineHeight: 1.25, fontWeight: 600 },
  search: {
    boxSizing: 'border-box',
    width: '100%',
    maxWidth: 480,
    minHeight: 44,
    padding: '8px 12px',
    border: '1px solid #8A8A8A',
    borderRadius: 6,
    font: 'inherit',
    // 16px or more stops iOS zooming into the field.
    fontSize: 16,
  },
  note: { margin: '0 0 12px', color: '#424242', fontSize: 14 },
  alert: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
    margin: '0 0 16px',
    padding: 12,
    border: '1px solid #E1DFDD',
    borderRadius: 8,
  },
  alertText: { margin: 0 },
  button: {
    minHeight: 44,
    padding: '0 20px',
    border: 'none',
    borderRadius: 6,
    color: '#ffffff',
    font: 'inherit',
    fontWeight: 600,
    cursor: 'pointer',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
    gap: 16,
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  cell: { display: 'flex', minWidth: 0 },
  card: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    padding: 0,
    border: '1px solid #E1DFDD',
    borderRadius: 8,
    overflow: 'hidden',
    background: '#ffffff',
    color: 'inherit',
    font: 'inherit',
    textAlign: 'left',
    cursor: 'pointer',
  },
  posterFrame: { position: 'relative', display: 'block', width: '100%' },
  poster: { display: 'block', width: '100%', aspectRatio: '16 / 9', background: '#F5F5F5' },
  posterImage: { display: 'block', width: '100%', height: '100%', objectFit: 'cover' },
  posterFallback: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    color: '#616161',
    fontSize: 14,
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    padding: '2px 8px',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    boxShadow: '0 0 0 1px rgba(0, 0, 0, 0.08)',
  },
  cardBody: { display: 'flex', flexDirection: 'column', gap: 4, flex: '1 1 auto', padding: '12px 14px 14px' },
  title: { fontSize: 16, lineHeight: 1.3, fontWeight: 600 },
  meta: { fontSize: 13, color: '#616161' },
  summary: {
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    fontSize: 14,
    color: '#424242',
  },
  action: { marginTop: 'auto', paddingTop: 6, fontSize: 14, fontWeight: 600 },
  dialog: {
    boxSizing: 'border-box',
    width: '100%',
    height: '100%',
    maxWidth: '100%',
    maxHeight: '100%',
    inset: 0,
    margin: 0,
    padding: 0,
    border: 'none',
    overflow: 'hidden',
    overscrollBehavior: 'contain',
    background: '#ffffff',
    color: '#242424',
  },
  dialogFrame: { display: 'flex', flexDirection: 'column', width: '100%', height: '100%' },
  bar: {
    flex: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    minHeight: 48,
    padding: '0 8px',
    borderBottom: '1px solid #E1DFDD',
  },
  back: {
    flex: 'none',
    minHeight: 44,
    minWidth: 44,
    padding: '0 12px',
    border: 'none',
    background: 'transparent',
    font: 'inherit',
    fontWeight: 600,
    cursor: 'pointer',
  },
  barTitle: {
    flex: '1 1 auto',
    minWidth: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontWeight: 600,
  },
  stage: { position: 'relative', flex: '1 1 auto', minHeight: 0 },
} satisfies Record<string, CSSProperties>;
