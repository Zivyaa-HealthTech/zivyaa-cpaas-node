# Zivyaa CPaaS for Node.js

Email and WhatsApp from your own server. Node.js 20.3 or newer; no other package is needed. Types are included.

```bash
npm install @zivyaa/cpaas
```

## Send a mail

```js
import { Zivyaa, ZivyaaError } from '@zivyaa/cpaas';

const zivyaa = new Zivyaa(process.env.ZIVYAA_KEY);

try {
  const { id } = await zivyaa.email.send({
    from: 'Meri Dukaan <bills@meridukaan.example>',
    to: 'asha@example.in',
    subject: 'Your bill 1042',
    html: '<p>Thank you, Asha.</p>',
  }, { idempotencyKey: 'bill/1042' });
} catch (e) {
  if (e instanceof ZivyaaError && e.code === 'domain_not_proven') { /* … */ }
  throw e;
}
```

An answer is the API's own JSON. Every request and field: <https://cpaas.zivyaa.in/docs/api>.

## What it does for you

- **Never twice.** Each send carries an `Idempotency-Key`, the same on every try. Give your own (such as `bill/1042`) and even your app starting again does not send it twice.
- **Asks again** after 429 and 503 when the API says how long to wait, and after a lost line or a 5xx when that is safe (reading, and sending). Twice at most, and never after a wait of more than a minute.
- **Says what is wrong**: `ZivyaaError` has the `status`, the `code`, the `detail`, the `errors` by field, how long to wait and the request's id.

## Lists

```js
for await (const mail of zivyaa.messages.each({ status: 'bounced' })) console.log(mail.id, mail.subject);
```

`list` gives one page; `each` goes through all of them.

## Webhooks

```js
import { webhookEvent } from '@zivyaa/cpaas';

app.post('/hooks/zivyaa', express.raw({ type: '*/*' }), (req, res) => {
  const event = webhookEvent(req.body, req.headers, process.env.ZIVYAA_WEBHOOK_SECRET); // throws if it is not ours
  if (event.type === 'email.bounced') markBad(event.data.to);
  res.sendStatus(204);
});
```

Use the request's body exactly as it came, before any JSON parsing.
