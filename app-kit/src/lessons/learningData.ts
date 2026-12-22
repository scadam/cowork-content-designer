/**
 * Learning data for the lessons kit.
 *
 *   LearningData                   the small interface the components use
 *   createSharePointLearningData() an implementation over the SharePoint connector's
 *                                  generated services: the two lists as tabular data
 *                                  sources, and the connector's "Get file content using
 *                                  path" action (GetFileContentByPath) for lesson files
 *   learningData                   the wired instance your app imports
 *
 * Lines marked ADAPT depend on your app: the names and paths of the generated
 * services, your site URL and how the app reads the signed-in user. Everything
 * else is generic and needs no change.
 */
import type {
  AnswerEntry,
  AnswersDocument,
  CatalogueItem,
  DeviceKind,
  Learner,
  LearningRecord,
  LessonFormat,
  LessonOrientation,
  LessonStatus,
  RecordStatus,
} from './types';

// ADAPT 1 of 3: generated services. The CLI names them after your lists and the
// connector; check the file names in your generated/services folder.
//   Power Apps code app (pa CLI): generated files live in src/generated  -> '../generated/services/...'
//   Copilot Code, Cowork or ms CLI app (Copilot Managed Runtime): generated/ is at the
//   app root, next to src/                                               -> '../../generated/services/...'
import { LearningcatalogueService } from '../generated/services/LearningcatalogueService'; // ADAPT: "Learning catalogue" list
import { LearningrecordsService } from '../generated/services/LearningrecordsService'; // ADAPT: "Learning records" list
import { SharePointService } from '../generated/services/SharePointService'; // ADAPT: SharePoint actions data source

// ADAPT 2 of 3: the signed-in user. This is the Power Apps code app SDK; for a
// Copilot Managed Runtime app, replace it and getCurrentLearner() at the end of this file.
import { getContext } from '@microsoft/power-apps/app'; // ADAPT

/** What the lesson components need from the data layer. */
export interface LearningData {
  /** Published lessons only, newest version per LessonId. */
  listLessons(): Promise<CatalogueItem[]>;
  /** The parsed player JSON for a lesson, ready for mountLesson(). */
  getPlayerSpec(item: CatalogueItem): Promise<object>;
  /** Creates a "Learning records" row, or updates it when record.itemId is set. Returns the saved record. */
  saveRecord(record: LearningRecord): Promise<LearningRecord>;
  /** The learner's own rows, newest first. */
  getMyRecords(email: string): Promise<LearningRecord[]>;
  /** Optional: a data: URL for a lesson poster (the content security policy blocks remote and blob: images). */
  getPoster?(item: CatalogueItem, orientation?: 'landscape' | 'portrait'): Promise<string | undefined>;
  /** Optional: who is signed in. */
  getCurrentLearner?(): Promise<Learner>;
}

/** The fields of a generated IOperationResult that the adapter reads. */
export interface OperationResult<T> {
  success: boolean;
  data?: T;
  error?: unknown;
  skipToken?: string;
}

/** The getAll options of a generated table service (IGetAllOptions). */
export interface GetAllOptions {
  maxPageSize?: number;
  select?: string[];
  filter?: string;
  orderBy?: string[];
  top?: number;
  skipToken?: string;
}

export interface TableService {
  getAll(options?: GetAllOptions): Promise<OperationResult<unknown[]>>;
}

export interface WritableTableService extends TableService {
  create(row: Record<string, unknown>): Promise<OperationResult<unknown>>;
  update(id: string, row: Record<string, unknown>): Promise<OperationResult<unknown>>;
}

/** The generated services the SharePoint implementation calls. */
export interface SharePointServices {
  catalogue: TableService;
  records: WritableTableService;
  /** GetFileContentByPath bound to your site. `path` is site-relative, for example "/Shared Documents/...". */
  getFileContentByPath(path: string): Promise<OperationResult<unknown>>;
  getCurrentLearner?(): Promise<Learner>;
}

export interface SharePointOptions {
  /** URL segment of the document library. Default "Shared Documents" (the library called "Documents"). */
  libraryUrlSegment?: string;
  /** Site URL, used to turn absolute file URLs in the catalogue into site-relative paths. */
  siteUrl?: string;
  /**
   * Catalogue columns to request. Default: all columns. Listing them (for example to
   * skip Transcript) makes the call smaller, but an unknown column name fails the call.
   */
  catalogueColumns?: string[];
  /** Optional server-side filter, for example "Status eq 'Published'". Rows are always filtered here as well. */
  catalogueFilter?: string;
  /** Rows per page. Default 200. */
  pageSize?: number;
  /** Most pages read per call. Default 50. */
  maxPages?: number;
  /** Largest player file accepted, in bytes. Default 8 MB. */
  maxSpecBytes?: number;
  /**
   * How Choice columns are written. Current generated models expect { Value: "..." } ('object').
   * Use 'string' only with an older generated model that still declares plain strings; better,
   * refresh the data source, because SharePoint silently drops plain-string Choice writes.
   */
  choiceWrites?: 'object' | 'string';
}

/** A failed SharePoint call. The message is safe to show; it never contains connector output. */
export class LearningDataError extends Error {
  readonly operation: string;
  readonly status: number | undefined;

  constructor(operation: string, message: string, status?: number) {
    super(message);
    this.name = 'LearningDataError';
    this.operation = operation;
    this.status = status;
  }
}

const LESSON_STATUSES: readonly LessonStatus[] = ['Draft', 'In review', 'Published', 'Retired'];
const LESSON_FORMATS: readonly LessonFormat[] = ['Film', 'Walkthrough', 'Knowledge check', 'Scenario', 'Module'];
const ORIENTATIONS: readonly LessonOrientation[] = ['Any', 'Phone first', 'Landscape'];
const RECORD_STATUSES: readonly RecordStatus[] = ['Started', 'Completed', 'Passed', 'Failed'];
const DEVICES: readonly DeviceKind[] = ['Phone', 'Tablet', 'Desktop'];

/** Multiple lines of text columns hold up to 63,999 characters; keep Answers under that. */
const MAX_ANSWERS_CHARS = 60_000;

export function createSharePointLearningData(
  sp: SharePointServices,
  options: SharePointOptions = {},
): LearningData {
  const library = (options.libraryUrlSegment ?? 'Shared Documents').replace(/^\/+|\/+$/g, '');
  const pageSize = options.pageSize ?? 200;
  const maxPages = options.maxPages ?? 50;
  const maxSpecBytes = options.maxSpecBytes ?? 8 * 1024 * 1024;
  const choice = (value: string): unknown => (options.choiceWrites === 'string' ? value : { Value: value });
  const specs = new Map<string, Promise<object>>();
  const posters = new Map<string, Promise<string | undefined>>();

  async function readAll(table: TableService, operation: string, query: GetAllOptions): Promise<unknown[]> {
    const rows: unknown[] = [];
    let skipToken: string | undefined;
    for (let page = 0; page < maxPages; page++) {
      const token = skipToken;
      const result = await call(operation, () =>
        table.getAll({ ...query, maxPageSize: pageSize, ...(token ? { skipToken: token } : {}) }),
      );
      if (!Array.isArray(result.data)) {
        throw new LearningDataError(operation, 'SharePoint returned list rows in an unexpected shape.');
      }
      rows.push(...result.data);
      const next: unknown = result.skipToken;
      if (typeof next !== 'string' || next.trim() === '') return rows;
      skipToken = next;
    }
    console.warn(`[lessons] ${operation}: stopped after ${maxPages} pages`);
    return rows;
  }

  async function readFile(operation: string, path: string): Promise<unknown> {
    const result = await call(operation, () => sp.getFileContentByPath(path));
    return result.data;
  }

  const data: LearningData = {
    async listLessons() {
      const query: GetAllOptions = {};
      if (options.catalogueColumns) query.select = [...options.catalogueColumns];
      if (options.catalogueFilter) query.filter = options.catalogueFilter;
      const rows = await readAll(sp.catalogue, 'listLessons', query);
      const newest = new Map<string, CatalogueItem>();
      for (const row of rows) {
        const item = toCatalogueItem(row);
        if (!item || item.status !== 'Published' || !item.playerPath) continue;
        const key = item.lessonId.toLowerCase();
        const seen = newest.get(key);
        if (!seen || isNewer(item, seen)) newest.set(key, item);
      }
      return [...newest.values()].sort(
        (a, b) => (b.publishedOn ?? '').localeCompare(a.publishedOn ?? '') || a.title.localeCompare(b.title),
      );
    },

    getPlayerSpec(item) {
      let path: string;
      try {
        path = libraryPath(library, item.playerPath, options.siteUrl);
      } catch (error) {
        return Promise.reject(error);
      }
      const cached = specs.get(path);
      if (cached) {
        remember(specs, path, cached, 3);
        return cached;
      }
      const pending = readFile('getPlayerSpec', path).then(async (content) => {
        const spec = await decodeJsonFile(content, maxSpecBytes);
        if (!isRecord(spec)) {
          throw new LearningDataError('getPlayerSpec', 'The lesson file is not a player spec.');
        }
        return spec;
      });
      remember(specs, path, pending, 3);
      pending.catch(() => specs.delete(path));
      return pending;
    },

    async saveRecord(record) {
      if (!record.learnerEmail.trim()) {
        throw new LearningDataError('saveRecord', 'There is no learner email to save this record against.');
      }
      const row = toRow(record, choice);
      const id = record.itemId;
      const result = id
        ? await call('saveRecord', () => sp.records.update(id, row))
        : await call('saveRecord', () => sp.records.create(row));
      const stored = readBack(result.data);
      if (!stored) {
        // Accepted, but SharePoint sent nothing back to check against.
        return { ...record, itemId: id, modified: new Date().toISOString() };
      }
      const dropped: string[] = [];
      if (stored.status !== record.status) dropped.push('Status');
      if (stored.lessonId !== record.lessonId) dropped.push('LessonId');
      if (stored.learnerEmail.toLowerCase() !== record.learnerEmail.trim().toLowerCase()) dropped.push('LearnerEmail');
      if (dropped.length > 0) {
        console.error('[lessons] saveRecord: SharePoint did not keep', dropped);
        throw new LearningDataError(
          'saveRecord',
          `SharePoint accepted the record but did not keep ${dropped.join(', ')}. ` +
            'Refresh the "Learning records" data source so Choice columns are written as { Value }.',
        );
      }
      return { ...record, itemId: stored.itemId || id, modified: stored.modified || new Date().toISOString() };
    },

    async getMyRecords(email) {
      const address = email.trim();
      if (!address) return [];
      const rows = await readAll(sp.records, 'getMyRecords', {
        filter: `LearnerEmail eq '${escapeODataString(address)}'`,
      });
      const lower = address.toLowerCase();
      return rows
        .map(toLearningRecord)
        .filter((r): r is LearningRecord => r !== undefined && r.learnerEmail.toLowerCase() === lower)
        .sort(newestFirst);
    },

    getPoster(item, orientation = 'landscape') {
      const relative =
        (orientation === 'portrait' ? item.posterPortraitPath : item.posterPath) ||
        sibling(item.playerPath, orientation === 'portrait' ? 'poster-portrait.png' : 'poster-landscape.png');
      if (!relative) return Promise.resolve(undefined);
      let path: string;
      try {
        path = libraryPath(library, relative, options.siteUrl);
      } catch {
        return Promise.resolve(undefined);
      }
      const cached = posters.get(path);
      if (cached) return cached;
      const pending = readFile('getPoster', path).then(
        (content) => toImageDataUrl(content, imageType(path)),
        () => undefined,
      );
      remember(posters, path, pending, 200);
      return pending;
    },
  };

  if (sp.getCurrentLearner) data.getCurrentLearner = sp.getCurrentLearner;
  return data;
}

// ---------------------------------------------------------------------------
// Connector calls and errors

async function call<T>(operation: string, run: () => Promise<OperationResult<T>>): Promise<OperationResult<T>> {
  let result: OperationResult<T> | undefined;
  try {
    result = await run();
  } catch (error) {
    throw failure(operation, statusOf(error));
  }
  if (!result || !result.success) throw failure(operation, statusOf(result?.error));
  return result;
}

function failure(operation: string, status: number | undefined): LearningDataError {
  // Log the operation and HTTP status only: connector errors can carry personal data.
  console.error('[lessons] SharePoint call failed', { operation, status });
  const message =
    status === 401 || status === 403
      ? 'SharePoint refused the request. Check you can open the site, and that no policy blocks this connector action.'
      : status === 404
        ? 'SharePoint could not find the list or file.'
        : status === 429
          ? 'SharePoint is busy. Try again in a minute.'
          : 'The SharePoint request failed.';
  return new LearningDataError(operation, message, status);
}

function statusOf(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) return undefined;
  const status = (error as { status?: unknown }).status;
  return typeof status === 'number' && Number.isInteger(status) && status >= 100 && status <= 599 ? status : undefined;
}

// ---------------------------------------------------------------------------
// Rows

function toCatalogueItem(row: unknown): CatalogueItem | undefined {
  if (!isRecord(row)) return undefined;
  const lessonId = text(row['LessonId']);
  if (!lessonId) return undefined;
  return {
    itemId: idOf(row),
    title: text(row['Title']) || lessonId,
    lessonId,
    version: text(row['Version']),
    status: oneOf(choiceText(row['Status']), LESSON_STATUSES),
    format: oneOf(choiceText(row['Format']), LESSON_FORMATS),
    summary: plain(row['Summary']),
    audience: text(row['Audience']),
    topics: text(row['Topics'])
      .split(',')
      .map((topic) => topic.trim())
      .filter(Boolean),
    minutes: num(row['Minutes']),
    questions: num(row['Questions']),
    passMark: num(row['PassMark']),
    orientation: oneOf(choiceText(row['Orientation']), ORIENTATIONS),
    narrated: bool(row['Narrated']),
    language: text(row['Language']),
    playerPath: text(row['PlayerPath']),
    lessonPath: text(row['LessonPath']),
    posterPath: text(row['PosterPath']),
    posterPortraitPath: text(row['PosterPortraitPath']),
    folderUrl: urlText(row['FolderUrl']),
    keyPoints: plain(row['KeyPoints'])
      .split(/\r?\n/)
      .map((line) => line.replace(/^\s*(?:[-*\u2022]|\d+[.)])\s*/, '').trim())
      .filter(Boolean),
    transcript: plain(row['Transcript']),
    sources: plain(row['Sources']),
    owner: text(row['Owner']),
    reviewDue: dateOnly(row['ReviewDue']),
    publishedOn: dateOnly(row['PublishedOn']),
  };
}

function toLearningRecord(row: unknown): LearningRecord | undefined {
  if (!isRecord(row)) return undefined;
  const status = oneOf(choiceText(row['Status']), RECORD_STATUSES);
  const lessonId = text(row['LessonId']);
  if (!status || !lessonId) return undefined;
  const doc = decodeAnswers(row['Answers']);
  return {
    itemId: idOf(row) || undefined,
    learnerName: text(row['Title']),
    learnerEmail: text(row['LearnerEmail']),
    lessonId,
    version: text(row['Version']),
    status,
    score: num(row['Score']),
    attempts: num(row['Attempts']),
    seconds: num(row['Seconds']),
    completedOn: text(row['CompletedOn']) || undefined,
    device: oneOf(choiceText(row['Device']), DEVICES),
    answers: doc.answers,
    resume: doc.resume,
    modified: text(row['Modified']) || text(row['Created']) || undefined,
  };
}

/** The fields compared after a write, read from the row SharePoint returns. */
function readBack(
  row: unknown,
): { itemId: string; status: string; lessonId: string; learnerEmail: string; modified: string } | undefined {
  if (!isRecord(row)) return undefined;
  return {
    itemId: idOf(row),
    status: choiceText(row['Status']),
    lessonId: text(row['LessonId']),
    learnerEmail: text(row['LearnerEmail']),
    modified: text(row['Modified']),
  };
}

function toRow(record: LearningRecord, choice: (value: string) => unknown): Record<string, unknown> {
  const row: Record<string, unknown> = {
    Title: (record.learnerName.trim() || record.learnerEmail.trim()).slice(0, 255),
    LearnerEmail: record.learnerEmail.trim(),
    LessonId: record.lessonId,
    Version: record.version,
    Status: choice(record.status),
    Answers: encodeAnswers(record.answers ?? [], record.resume),
  };
  if (record.score !== undefined) row['Score'] = record.score;
  if (record.attempts !== undefined) row['Attempts'] = record.attempts;
  if (record.seconds !== undefined) row['Seconds'] = Math.round(record.seconds);
  if (record.completedOn) row['CompletedOn'] = record.completedOn;
  if (record.device) row['Device'] = choice(record.device);
  return row;
}

function encodeAnswers(answers: AnswerEntry[], resume: unknown): string {
  let list = answers;
  let json = resume === undefined ? undefined : stringify({ v: 1, answers: list, resume } satisfies AnswersDocument);
  if (json === undefined || json.length > MAX_ANSWERS_CHARS) {
    if (resume !== undefined) console.warn('[lessons] resume state too large to store; this attempt cannot resume');
    json = stringify({ v: 1, answers: list } satisfies AnswersDocument) ?? '{"v":1,"answers":[]}';
  }
  while (json.length > MAX_ANSWERS_CHARS && list.length > 0) {
    list = list.slice(Math.ceil(list.length / 4));
    json = stringify({ v: 1, answers: list, truncated: true } satisfies AnswersDocument) ?? '{"v":1,"answers":[]}';
  }
  return json;
}

function decodeAnswers(value: unknown): { answers?: AnswerEntry[]; resume?: unknown } {
  if (typeof value !== 'string' || !value.trim()) return {};
  const parsed = parseLoose(value) ?? parseLoose(plain(value));
  if (parsed === undefined) return {};
  const list: unknown[] = Array.isArray(parsed)
    ? parsed
    : isRecord(parsed) && Array.isArray(parsed['answers'])
      ? (parsed['answers'] as unknown[])
      : [];
  const answers: AnswerEntry[] = [];
  for (const entry of list) {
    if (!isRecord(entry)) continue;
    const { question, objective, response, correct, at } = entry;
    if (typeof question !== 'string' || typeof correct !== 'boolean') continue;
    answers.push({
      question,
      response: typeof response === 'string' ? response : (stringify(response) ?? ''),
      correct,
      ...(typeof objective === 'string' ? { objective } : {}),
      ...(typeof at === 'string' ? { at } : {}),
    });
  }
  return { answers, resume: isRecord(parsed) ? parsed['resume'] : undefined };
}

function newestFirst(a: LearningRecord, b: LearningRecord): number {
  return timeOf(b.modified) - timeOf(a.modified) || Number(b.itemId ?? 0) - Number(a.itemId ?? 0);
}

function isNewer(a: CatalogueItem, b: CatalogueItem): boolean {
  const byVersion = compareVersions(a.version, b.version);
  if (byVersion !== 0) return byVersion > 0;
  const byDate = (a.publishedOn ?? '').localeCompare(b.publishedOn ?? '');
  if (byDate !== 0) return byDate > 0;
  return Number(a.itemId) > Number(b.itemId);
}

/** "v2" > "v1", "1.10" > "1.9", "10" > "9". */
function compareVersions(a: string, b: string): number {
  const left = a.trim().replace(/^v/i, '').split(/[.\-_]/);
  const right = b.trim().replace(/^v/i, '').split(/[.\-_]/);
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    const x = left[i] ?? '0';
    const y = right[i] ?? '0';
    const numeric = /^\d+$/.test(x) && /^\d+$/.test(y);
    const diff = numeric ? Number(x) - Number(y) : x.localeCompare(y, undefined, { numeric: true });
    if (diff !== 0) return diff > 0 ? 1 : -1;
  }
  return 0;
}

// ---------------------------------------------------------------------------
// Paths

/** Turns a library-relative path from the catalogue into the site-relative path the connector expects. */
function libraryPath(library: string, relative: string, siteUrl?: string): string {
  let path = relative.trim().replace(/\\/g, '/');
  if (/^https?:\/\//i.test(path)) {
    try {
      path = safeDecode(new URL(path).pathname);
      if (siteUrl) {
        const site = safeDecode(new URL(siteUrl).pathname).replace(/\/+$/, '');
        if (site && path.toLowerCase().startsWith(`${site.toLowerCase()}/`)) path = path.slice(site.length);
      }
    } catch {
      throw new LearningDataError('path', 'The catalogue holds a file address that is not valid.');
    }
  } else if (/%[0-9a-f]{2}/i.test(path)) {
    path = safeDecode(path);
  }
  // A path that starts with "/" is already site-relative and names its library, for example
  // "/Shared Documents/Learning content/..." on a team site or "/Documents/Learning content/..."
  // on a personal (OneDrive) site. The publisher writes paths this way. Anything else is
  // treated as relative to the library.
  const siteRelative = path.startsWith('/');
  path = path.replace(/^\/+/, '');
  if (!path || path.split('/').some((part) => part === '..' || part === '.')) {
    throw new LearningDataError('path', 'The catalogue holds a file path that is not valid.');
  }
  if (siteRelative) return `/${path}`;
  return path.toLowerCase().startsWith(`${library.toLowerCase()}/`) ? `/${path}` : `/${library}/${path}`;
}

function sibling(path: string, fileName: string): string {
  const slash = path.lastIndexOf('/');
  return slash >= 0 ? `${path.slice(0, slash + 1)}${fileName}` : '';
}

function imageType(path: string): string {
  const ext = /\.([a-z0-9]+)$/i.exec(path)?.[1]?.toLowerCase();
  if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg';
  if (ext === 'webp') return 'image/webp';
  if (ext === 'gif') return 'image/gif';
  if (ext === 'svg') return 'image/svg+xml';
  return 'image/png';
}

// ---------------------------------------------------------------------------
// File content. Depending on the runtime and the response content type, the
// connector returns bytes (Uint8Array), base64 text, a binary string, a
// { $content } envelope or, for application/json, an already-parsed object.

const BASE64 = /^[A-Za-z0-9+/_-]{4,}={0,2}$/;

async function decodeJsonFile(content: unknown, maxBytes: number): Promise<unknown> {
  if (content === undefined || content === null) {
    throw new LearningDataError('getPlayerSpec', 'The lesson file came back empty.');
  }
  if (typeof content === 'string') return parseJsonText(stringToText(content), maxBytes);
  const bytes = await toBytes(content);
  if (bytes) {
    if (bytes.byteLength > maxBytes) throw tooBig();
    return parseJsonText(bytesToText(bytes), maxBytes);
  }
  if (isRecord(content) && typeof content['$content'] === 'string') {
    return parseJsonText(bytesToText(base64ToBytes(content['$content'])), maxBytes);
  }
  if (isRecord(content)) return content;
  throw new LearningDataError('getPlayerSpec', 'The lesson file came back in an unexpected form.');
}

function stringToText(value: string): string {
  const s = value.charCodeAt(0) === 0xfeff ? value.slice(1) : value;
  const head = s.trimStart();
  if (head.startsWith('{') || head.startsWith('[')) return fromBinaryString(s);
  try {
    if (head.startsWith('data:')) {
      const comma = head.indexOf(',');
      const meta = head.slice(5, Math.max(comma, 5));
      const body = comma >= 0 ? head.slice(comma + 1) : '';
      return /;base64$/i.test(meta) ? bytesToText(base64ToBytes(body)) : decodeURIComponent(body);
    }
    const compact = head.replace(/\s+/g, '');
    if (BASE64.test(compact)) return bytesToText(base64ToBytes(compact));
  } catch {
    // Fall through to the error below.
  }
  throw new LearningDataError('getPlayerSpec', 'The lesson file is not JSON.');
}

function parseJsonText(json: string, maxBytes: number): unknown {
  if (json.length > maxBytes) throw tooBig();
  try {
    return JSON.parse(json) as unknown;
  } catch {
    throw new LearningDataError('getPlayerSpec', 'The lesson file is not valid JSON.');
  }
}

function tooBig(): LearningDataError {
  return new LearningDataError('getPlayerSpec', 'The lesson file is larger than this app accepts.');
}

async function toImageDataUrl(content: unknown, mime: string): Promise<string | undefined> {
  if (typeof content === 'string') {
    const s = content.trim();
    if (/^data:image\/(?:png|jpeg|gif|webp|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/i.test(s)) {
      return s.replace(/\s+/g, '');
    }
    const compact = s.replace(/\s+/g, '');
    if (BASE64.test(compact)) return `data:${mime};base64,${compact.replace(/-/g, '+').replace(/_/g, '/')}`;
    if (!/[\u0100-\uffff]/.test(content)) {
      // A binary string: one character per byte.
      return `data:${mime};base64,${bytesToBase64(Uint8Array.from(content, (c) => c.charCodeAt(0)))}`;
    }
    return undefined;
  }
  const bytes = await toBytes(content);
  if (bytes) return `data:${mime};base64,${bytesToBase64(bytes)}`;
  if (isRecord(content) && typeof content['$content'] === 'string') {
    return `data:${mime};base64,${content['$content'].replace(/\s+/g, '')}`;
  }
  return undefined;
}

async function toBytes(value: unknown): Promise<Uint8Array | undefined> {
  if (value instanceof Uint8Array) return value;
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  if (typeof Blob !== 'undefined' && value instanceof Blob) return new Uint8Array(await value.arrayBuffer());
  if (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((n) => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= 255)
  ) {
    return Uint8Array.from(value as number[]);
  }
  return undefined;
}

function bytesToText(bytes: Uint8Array): string {
  return new TextDecoder('utf-8').decode(bytes);
}

/** Text that arrived as one character per byte is decoded as UTF-8; real text is left alone. */
function fromBinaryString(s: string): string {
  if (!/[\u0080-\u00ff]/.test(s) || /[\u0100-\uffff]/.test(s)) return s;
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(s, (c) => c.charCodeAt(0)));
  } catch {
    return s;
  }
}

function base64ToBytes(value: string): Uint8Array {
  const clean = value.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(clean + '==='.slice((clean.length + 3) % 4));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

// ---------------------------------------------------------------------------
// Small helpers

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function text(value: unknown): string {
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return '';
}

function num(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value))) return Number(value);
  return undefined;
}

function bool(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value !== 0;
  return typeof value === 'string' && /^(?:yes|true|1)$/i.test(value.trim());
}

/** Choice columns read as { Value } objects (or strings in older models). */
function choiceText(value: unknown): string {
  if (typeof value === 'string') return value.trim();
  if (Array.isArray(value)) return choiceText(value[0]);
  if (isRecord(value)) return text(value['Value']);
  return '';
}

function oneOf<T extends string>(value: string, allowed: readonly T[]): T | undefined {
  const lower = value.toLowerCase();
  return allowed.find((option) => option.toLowerCase() === lower);
}

function idOf(row: Record<string, unknown>): string {
  const id = row['ID'] ?? row['Id'] ?? row['id'];
  return typeof id === 'number' || typeof id === 'string' ? String(id) : '';
}

/** Hyperlink columns can read as a URL string, "url, description" or a { Url } object. */
function urlText(value: unknown): string {
  if (isRecord(value)) return text(value['Url'] ?? value['url'] ?? value['Uri']);
  const s = text(value);
  const comma = s.indexOf(', ');
  return comma > 0 && /^https?:\/\//i.test(s) ? s.slice(0, comma) : s;
}

function dateOnly(value: unknown): string | undefined {
  const s = text(value);
  return /^(\d{4}-\d{2}-\d{2})/.exec(s)?.[1] ?? (s || undefined);
}

/** Text of a multiple lines of text column; strips markup if the column is rich text. */
function plain(value: unknown): string {
  const s = typeof value === 'string' ? value : '';
  if (!/<[a-z][\s\S]*>/i.test(s)) return s.trim();
  const withBreaks = s.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(?:p|div|li)>/gi, '\n');
  if (typeof DOMParser === 'undefined') return withBreaks.replace(/<[^>]*>/g, '').trim();
  // DOMParser documents are inert: no scripts run and no resources load.
  return (new DOMParser().parseFromString(withBreaks, 'text/html').body.textContent ?? '').trim();
}

function escapeODataString(value: string): string {
  return value.replace(/'/g, "''");
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseLoose(json: string): unknown {
  try {
    return JSON.parse(json) as unknown;
  } catch {
    return undefined;
  }
}

function stringify(value: unknown): string | undefined {
  try {
    return JSON.stringify(value);
  } catch {
    return undefined;
  }
}

function timeOf(iso: string | undefined): number {
  const t = iso ? Date.parse(iso) : NaN;
  return Number.isNaN(t) ? 0 : t;
}

/** Small least-recently-used cache: the entry moves to the end; the oldest go first. */
function remember<V>(cache: Map<string, V>, key: string, value: V, limit: number): void {
  cache.delete(key);
  cache.set(key, value);
  while (cache.size > limit) {
    const oldest = cache.keys().next();
    if (oldest.done) break;
    cache.delete(oldest.value);
  }
}

// ---------------------------------------------------------------------------
// Wiring for your app

// ADAPT 3 of 3: your site. The site that holds both lists and the document library.
const SITE_URL = 'https://contoso.sharepoint.com/sites/Learning'; // ADAPT
const LIBRARY_URL_SEGMENT = 'Shared Documents'; // ADAPT only for rows whose paths do not start with '/' ('Documents' on a personal OneDrive site)

export const learningData: LearningData = createSharePointLearningData(
  {
    catalogue: { getAll: (options) => LearningcatalogueService.getAll(options) },
    records: {
      getAll: (options) => LearningrecordsService.getAll(options),
      create: (row) => LearningrecordsService.create(row as Parameters<typeof LearningrecordsService.create>[0]),
      update: (id, row) =>
        LearningrecordsService.update(id, row as Parameters<typeof LearningrecordsService.update>[1]),
    },
    // inferContentType false: the file comes back as plain bytes rather than a parsed or re-typed body.
    getFileContentByPath: (path) => SharePointService.GetFileContentByPath(SITE_URL, path, false),
    getCurrentLearner,
  },
  { libraryUrlSegment: LIBRARY_URL_SEGMENT, siteUrl: SITE_URL },
);

/** Power Apps code app: getContext() carries the user principal name, normally the work email address. */
async function getCurrentLearner(): Promise<Learner> {
  const { user } = await getContext();
  return { id: user.objectId, name: user.fullName || user.userPrincipalName, email: user.userPrincipalName };
}

/*
  ADAPT for Copilot Code, Cowork or ms CLI apps (Copilot Managed Runtime). getUser() returns
  fullName, objectId and tenantId but no email, so read the address from Office 365 Users.
  Add that connector as an action data source, remove the getContext import above, and use:

  import { getUser } from '@microsoft/cmr-apps/auth'; // Cowork App Builder apps: '@microsoft/managed-apps/auth'
  import { Office365UsersService } from '../../generated/services/Office365UsersService';

  async function getCurrentLearner(): Promise<Learner> {
    const user = await getUser();
    const me = await Office365UsersService.MyProfile_V2('mail,userPrincipalName,displayName');
    const email = me.success ? (me.data?.mail ?? me.data?.userPrincipalName ?? '') : '';
    return { id: user.objectId, name: user.fullName || me.data?.displayName || email, email };
  }
*/
