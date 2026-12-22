/**
 * Types for content-designer-player.js, the lesson player that ships with the
 * Content Designer skill. It is an ES module with no dependencies. mountLesson
 * renders into a shadow root on the host element, so the player's styles never
 * leak into the app and the app's styles never reach the player.
 *
 * Keep this file next to content-designer-player.js (for example in
 * src/lessons/) so that `import { mountLesson } from './content-designer-player.js'`
 * is typed. This file only describes the module; it adds no code.
 */

/** Which lesson an event is about. */
export type LessonRef = { id: string; version: string; title: string };

/** Everything the player reports while a learner works through a lesson. */
export type LessonEvent =
  | { type: 'ready'; lesson: LessonRef }
  | { type: 'progress'; lesson: LessonRef; part: string; percent: number }
  | {
      type: 'answered';
      lesson: LessonRef;
      question: string;
      objective?: string;
      response: string;
      correct: boolean;
    }
  | { type: 'scored'; lesson: LessonRef; score: number; passed: boolean; final: boolean; attempt: number }
  | {
      type: 'completed';
      lesson: LessonRef;
      status: 'completed' | 'passed' | 'failed';
      score?: number;
      seconds: number;
    }
  | { type: 'state'; lesson: LessonRef; state: unknown };

/** Options for mountLesson. */
export interface MountLessonOptions {
  /** The learner, passed through to the player. */
  learner?: { id?: string; name?: string };
  /** The last `state` payload the host saved. The player resumes from it. */
  resume?: unknown;
  /** Who records progress. Default 'host': the host records it from onEvent. 'none' turns tracking off. */
  tracking?: 'host' | 'none';
  /** Preferred layout. */
  orientation?: 'auto' | 'portrait' | 'landscape';
  /** Id of the part to open first. */
  startPart?: string;
  /** Receives every LessonEvent. */
  onEvent?: (e: LessonEvent) => void;
}

/** Controls for a mounted lesson. Call destroy() before you remove the host element. */
export interface LessonHandle {
  destroy(): void;
  play(): void;
  pause(): void;
  goPart(id: string): void;
}

/**
 * Renders a compiled lesson into `host`. `spec` is the parsed
 * `<lessonId>.player.json` object (not a string or a URL).
 */
export function mountLesson(host: HTMLElement, spec: object, options?: MountLessonOptions): LessonHandle;

/*
 * Framed standalone page. Code apps do not use this route (see the kit README).
 * When the self-contained `<lessonId>.html` page runs inside a frame, the host
 * window sends HostInitMessage to the frame first. The page then sends every
 * LessonEvent to the host window as a PlayerMessage. Each side should check the
 * other's origin before it trusts a message.
 */

/** Sent by the host window to the framed lesson page. */
export type HostInitMessage = {
  ns: 'content-designer-host';
  v: 1;
  type: 'init';
  learner?: { id?: string; name?: string };
  resume?: unknown;
  tracking: 'host';
};

/** Sent by the framed lesson page to the host window, one per LessonEvent. */
export type PlayerMessage = { ns: 'content-designer'; v: 1 } & LessonEvent;
