/**
 * Zivyaa CPaaS for Node.js: email and WhatsApp from your own server. No other package is needed.
 *   const zivyaa = new Zivyaa(process.env.ZIVYAA_KEY);
 *   await zivyaa.email.send({ from: 'bills@yourdomain.in', to: 'asha@example.in', subject: 'Your bill', html: '<p>Thank you.</p>' });
 */
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { resources } from './api.js';

export const VERSION = '0.1.1';
/** A longer wait than this is yours to decide on: the refusal is given to you, with `retryAfter`. */
const LONGEST_WAIT = 60;

/** The API refused, or could not be reached (`status` 0). `code` is for your program, the message for a person. */
export class ZivyaaError extends Error {
  constructor({ status = 0, code, detail, errors = [], retryAfter = null, requestId = null, cause }) {
    super(`${code}: ${detail}`, cause ? { cause } : undefined);
    Object.assign(this, { name: 'ZivyaaError', status, code, detail, errors, retryAfter, requestId });
  }
}

export class Zivyaa {
  #key; #base; #timeout; #retries;
  constructor(key = process.env.ZIVYAA_KEY, { baseUrl = 'https://cpaas-api.zivyaa.in', timeout = 30_000, retries = 2 } = {}) {
    if (!key) throw new TypeError('Give your API key: new Zivyaa(key), or ZIVYAA_KEY in the environment.');
    this.#key = key; this.#base = baseUrl.replace(/\/+$/, ''); this.#timeout = timeout; this.#retries = retries;
    Object.assign(this, resources((...a) => this.#ask(...a), (...a) => this.#pages(...a)));
  }

  async #ask(method, path, { body, query, once, options = {} } = {}) {
    const asked = new URLSearchParams(Object.entries(query ?? {}).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => [k, v instanceof Date ? v.toISOString() : String(v)])).toString();
    // The same name on every try, so that what was accepted is never sent twice.
    const name = once ? options.idempotencyKey ?? randomUUID() : null, safe = method === 'GET' || once;
    const headers = { authorization: `Bearer ${this.#key}`, accept: 'application/json', 'user-agent': `zivyaa-node/${VERSION}`, ...(body ? { 'content-type': 'application/json' } : {}), ...(name ? { 'idempotency-key': name } : {}) };
    for (let tried = 0; ; tried++) {
      let refused;
      try {
        const limit = AbortSignal.timeout(options.timeout ?? this.#timeout);
        const answer = await fetch(`${this.#base}${path}${asked && `?${asked}`}`, { method, headers, body: body && JSON.stringify(body), redirect: 'manual', signal: options.signal ? AbortSignal.any([options.signal, limit]) : limit });
        const text = await answer.text();
        let data = null;
        try { data = JSON.parse(text); } catch { /* not ours: a proxy on the way */ }
        if (answer.ok && data) return data;
        const wait = answer.headers.get('retry-after');
        refused = new ZivyaaError({ status: answer.status, code: data?.code ?? `http_${answer.status}`, detail: data?.detail ?? 'The answer was not from the API.', errors: data?.errors, retryAfter: /^\d+$/.test(wait ?? '') ? Number(wait) : null, requestId: answer.headers.get('x-request-id') });
      } catch (e) {
        if (options.signal?.aborted) throw e;
        refused = new ZivyaaError({ code: 'no_answer', detail: e.name === 'TimeoutError' ? 'The API did not answer in time.' : 'The API could not be reached.', cause: e });
      }
      const { status, retryAfter } = refused;
      const again = status === 429 || (status === 503 && retryAfter !== null) || (safe && (status === 0 || status >= 500 || refused.code === 'request_in_progress'));
      if (!again || tried >= this.#retries || (retryAfter ?? 0) > LONGEST_WAIT) throw refused;
      await new Promise((ok) => setTimeout(ok, 1000 * (retryAfter ?? 0.5 * 2 ** tried * (0.5 + Math.random() / 2))));
    }
  }

  async* #pages(method, path, how, cursor) {
    for (let after = how.query?.after; ;) {
      const page = await this.#ask(method, path, { ...how, query: { ...how.query, after } });
      yield* page.data;
      if (!page.has_more || !page.data.length) return;
      after = page.data.at(-1)[cursor];
    }
  }
}

/**
 * The event in a webhook call, once it is shown to be ours. `body` is the request's body exactly as it came, before any JSON parsing;
 * `headers` is Node's req.headers or a Headers object. Throws a ZivyaaError with the code `bad_signature` for anything else.
 */
export function webhookEvent(body, headers, secret) {
  const h = (k) => String((typeof headers.get === 'function' ? headers.get(k) : headers[k]) ?? ''), id = h('webhook-id'), at = h('webhook-timestamp');
  const right = createHmac('sha256', Buffer.from(secret.replace(/^whsec_/, ''), 'base64')).update(`${id}.${at}.`).update(body).digest();
  const ours = h('webhook-signature').split(' ').some((one) => { const [v, sig] = one.split(','), given = Buffer.from(sig ?? '', 'base64'); return v === 'v1' && given.length === right.length && timingSafeEqual(given, right); });
  // Older than five minutes: a call someone recorded and sends again.
  if (!ours || !(Math.abs(Date.now() / 1000 - Number(at)) <= 300)) throw new ZivyaaError({ code: 'bad_signature', detail: 'This call was not signed by Zivyaa with this secret, or is too old.' });
  return JSON.parse(String(body));
}
