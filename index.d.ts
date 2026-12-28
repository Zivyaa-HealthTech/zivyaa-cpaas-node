import type { Resources, WebhookEvent } from './api.js';
export type * from './api.js';
export declare const VERSION: string;
export interface Settings { baseUrl?: string; /** The most milliseconds to wait for one answer; 30,000 when left out. */ timeout?: number; /** How many times to ask again; 2 when left out. */ retries?: number }
export interface Zivyaa extends Resources {}
export declare class Zivyaa { constructor(key?: string, settings?: Settings) }
/** The API refused, or could not be reached (`status` 0). */
export declare class ZivyaaError extends Error {
  readonly status: number; readonly code: string; readonly detail: string;
  readonly errors: { pointer: string; detail: string }[];
  /** Seconds to wait before asking again, when the API said so. */
  readonly retryAfter: number | null;
  /** Tell us this when you write to us about a request. */
  readonly requestId: string | null;
}
/** The event in a webhook call, once it is shown to be ours; `body` exactly as it came. */
export declare function webhookEvent(body: string | Buffer, headers: Headers | Record<string, string | string[] | undefined>, secret: string): WebhookEvent;
