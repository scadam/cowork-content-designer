/**
 * Shared types for the lessons kit. Field names follow the two SharePoint lists
 * the Content Designer publisher creates: "Learning catalogue" and "Learning records".
 */
import type { LessonEvent } from './content-designer-player.js';

export type { LessonEvent, LessonRef } from './content-designer-player.js';

/** One LessonEvent variant, for example LessonEventOf<'completed'>. */
export type LessonEventOf<T extends LessonEvent['type']> = Extract<LessonEvent, { type: T }>;

/** Choice values of "Learning catalogue". */
export type LessonStatus = 'Draft' | 'In review' | 'Published' | 'Retired';
export type LessonFormat = 'Film' | 'Walkthrough' | 'Knowledge check' | 'Scenario' | 'Module';
export type LessonOrientation = 'Any' | 'Phone first' | 'Landscape';

/** Choice values of "Learning records". */
export type RecordStatus = 'Started' | 'Completed' | 'Passed' | 'Failed';
export type DeviceKind = 'Phone' | 'Tablet' | 'Desktop';

/** A row of "Learning catalogue": one version of one lesson. */
export interface CatalogueItem {
  /** SharePoint list item ID. */
  itemId: string;
  title: string;
  lessonId: string;
  version: string;
  /** Undefined when the row holds a value outside the choice list. */
  status?: LessonStatus;
  format?: LessonFormat;
  summary: string;
  audience: string;
  /** The Topics column, split on commas. */
  topics: string[];
  minutes?: number;
  questions?: number;
  passMark?: number;
  orientation?: LessonOrientation;
  narrated: boolean;
  language: string;
  /** Library-relative path of the player JSON, for example "Learning content/spills/v1/spills.player.json". */
  playerPath: string;
  lessonPath: string;
  posterPath: string;
  posterPortraitPath: string;
  folderUrl: string;
  /** The KeyPoints column, one entry per line. */
  keyPoints: string[];
  transcript: string;
  sources: string;
  owner: string;
  /** YYYY-MM-DD. */
  reviewDue?: string;
  /** YYYY-MM-DD. */
  publishedOn?: string;
}

/** One answer, as kept in the Answers column. */
export interface AnswerEntry {
  question: string;
  objective?: string;
  response: string;
  correct: boolean;
  /** ISO 8601 time the learner answered. */
  at?: string;
}

/** The JSON document stored in the Answers column of "Learning records". */
export interface AnswersDocument {
  v: 1;
  answers: AnswerEntry[];
  /** The player's last `state` payload. Only on Started rows; removed when the attempt ends. */
  resume?: unknown;
  /** True when older answers were dropped so the document fits the column. */
  truncated?: boolean;
}

/** A row of "Learning records": one learner, one attempt at one lesson version. */
export interface LearningRecord {
  /** SharePoint list item ID. Set once the row exists; saving with it updates that row. */
  itemId?: string;
  /** Written to Title. */
  learnerName: string;
  learnerEmail: string;
  lessonId: string;
  version: string;
  status: RecordStatus;
  score?: number;
  attempts?: number;
  seconds?: number;
  /** ISO 8601. */
  completedOn?: string;
  device?: DeviceKind;
  answers?: AnswerEntry[];
  /** Resume payload from a Started row. */
  resume?: unknown;
  /** Last modified time reported by SharePoint (read only). */
  modified?: string;
}

/** The signed-in person. */
export interface Learner {
  /** Stable id passed to the player, for example the Microsoft Entra object id. */
  id: string;
  name: string;
  /** Written to LearnerEmail and used to find the learner's own records. */
  email: string;
}
