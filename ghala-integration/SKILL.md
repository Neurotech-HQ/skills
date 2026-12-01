---
name: ghala-integration
description: Build integrations with Ghala (v3.ghala.io), one API for SMS, WhatsApp, Instagram, one-time codes, a shared inbox, AI agents and a shop that sells on WhatsApp. Use this skill whenever the user mentions Ghala, sends SMS or WhatsApp messages to customers in Tanzania through an API, sends or verifies one-time codes, handles Ghala webhooks or message statuses, manages contacts, groups or campaigns, answers conversations, or builds a WhatsApp shop with orders and payments. Covers keys and scopes, test mode and its numbers with fixed outcomes, errors, idempotency, pagination, rate limits and every endpoint.
license: MIT
---

# Ghala integration

Ghala brings SMS, WhatsApp, Instagram and one-time codes together behind one API, with one inbox for every conversation, AI agents that answer customers, and a shop that sells on WhatsApp. You are writing code that calls it from the user's application, in whatever language they use; adapt the examples here to it.

## API basics

- **Base URL**: `https://v3.ghala.io`, endpoints under `/v1`. JSON over HTTPS.
- **Authentication**: `Authorization: Bearer $GHALA_KEY`. A key starts `ghala_test_` or `ghala_live_` and acts only in the workspace that made it.
- **One way to send**: `POST /v1/messages` sends on every channel; `channel` says which.

## Rules for an agent

1. **Read the key from `GHALA_KEY`.** Never write a key into code, a file, a log, a commit or a URL. A key in the query string is refused with `401`.
2. **Start with a test key.** It is checked like a live one, reaches no phone and costs nothing.
3. **Ask the user before any live call that sends or spends.** A live key sends for real and is charged from the workspace's wallet.
4. **Send an `Idempotency-Key` with every send**, tied to what it is for (`order-1042-confirmation`), and retry with the same value.
5. **Branch on the error's `code`**, never on its `reason` text. Repeat a request only when `retryable` is `true`.
6. **Keys never manage keys, move money or change webhooks.** Creating a key, topping up, connecting a channel and adding a webhook endpoint are done by an owner or admin in the Ghala dashboard. Tell the user; do not look for an endpoint.

## Conventions

- **Bodies** are JSON, sent with `Content-Type: application/json`. A property an endpoint does not know is refused with `400 unknown_field`, never ignored.
- **Phone numbers** are accepted as people type them, such as `0712 345 678` or `+255712345678`, and come back as country code and digits: `255712345678`.
- **Money** is an integer in minor units, in fields ending `_minor`: `50000` is TZS 500.00. The shop's `price` fields are the exception: the amount as written, `"3500.00"`.
- **Times** are RFC 3339, and **ids** are UUIDs.
- **Every answer** carries an `X-Request-Id`. Quote it when you contact us.

## Scopes

A key can do only what its scopes allow. A key with no scopes can do nothing.

| Scope | Allows |
|---|---|
| `messages:send` | send a message; launch, resume or retry a campaign |
| `messages:read` | message history and the overview |
| `contacts:read` | contacts, groups and suppressions |
| `contacts:write` | create, import and delete contacts; manage groups and suppressions |
| `campaigns:read` | campaigns, their runs and stats |
| `campaigns:write` | create, edit, schedule, pause and cancel campaigns |
| `sender_ids:read` | your sender IDs |
| `wallet:read` | the balance and the ledger |
| `templates:read` | a WhatsApp number's templates |
| `numbers:read` | the WhatsApp numbers the workspace has connected |
| `otp:send` | send and resend one-time codes, and nothing else |
| `otp:verify` | check a one-time code; spends nothing |
| `products:read` | the shop, its products, variants and stock |
| `products:write` | create and change the shop, products, variants, images and files, and move stock |
| `orders:read` | the shop's orders and sales |
| `orders:write` | take an order and move it along its statuses |
| `payments:write` | charge an order through the shop's payment link |
| `ai:read` | the AI's uses and its takeover window |

- Launching a campaign needs `messages:send`, not `campaigns:write`: a key that may draft a campaign is not one that may message a hundred thousand people.
- `otp:send` does not give `messages:send`. A key for your sign-in page can send codes and nothing else.
- No key can create keys, start a top-up, connect a channel or change webhooks. Those are for signed-in owners and admins only.

## Test mode

Most numbers are delivered. These give a fixed outcome, written in any form that reads as them (`0700000002`, `+255 700 000 002`):

| Number | Outcome |
|---|---|
| `255700000001` | `delivered` |
| `255700000002` | `failed`, with `failure_reason` and `error` set |
| `255700000003` | stays `sent` |
| `255700000004` | `delivered`, then `read` on WhatsApp |

Send to all four at once to see each event your integration must handle:

```bash
curl https://v3.ghala.io/v1/messages \
  -H "Authorization: Bearer $GHALA_KEY" \
  -H "Content-Type: application/json" \
  -d '{"channel": "sms", "from": "ACME", "to": ["255700000001", "255700000002", "255700000003", "255700000004"], "type": "text", "text": "Testing outcomes"}'
```

The failed one reads:

```json
{
  "phone": "255700000002",
  "status": "failed",
  "failure_reason": "undeliverable",
  "error": "The message could not be delivered.",
  "test": true
}
```

What a test key cannot do:

- **Campaigns.** A test key cannot launch, resume or retry one: `403 forbidden`.
- **Instagram.** There is no sandbox. A test key is refused with `not_configured`.
- **Your WhatsApp numbers.** They are live data, so a test key cannot list or read them, their health or their settings: `403 forbidden`. A test key still sends WhatsApp templates to the sandbox.
- **Changing the shop.** A test key reads the shop, its products, stock and orders, but cannot change them, take an order or charge one: `403 forbidden`.
- **One-time codes, before your first live code.** A test key's codes go to the sandbox only once your workspace has sent a code with a live key. Until then they are accepted and stay `queued`.
- **Checking a right code.** No answer, event or message history shows a code, and in test mode nobody receives it, so a test key can check the wrong-code answer but not a right one. See [One-time codes](references/guides/channels-otp.md#test-mode).

## Errors

| Status | `code` | Meaning |
|---|---|---|
| `400` | `missing_field` | a required input was absent; `field` names it |
| `400` | `invalid_value` | outside the allowed set or breaking a limit. A body that is not JSON is this, with `field: "Content-Type"` |
| `400` | `invalid_json` | the body did not parse |
| `400` | `unknown_field` | a property this endpoint does not accept; `field` is the misspelling |
| `400` | `invalid_address` | a phone number would not parse |
| `401` | `unauthorized` | see [Keys and scopes](references/guides/get-started-authentication.md) |
| `402` | `insufficient_funds` | the wallet cannot cover the send; nothing was sent |
| `403` | `insufficient_scope` | the key lacks the scope |
| `403` | `sender_id_not_approved` | your workspace may not send as this sender ID |
| `403` | `forbidden` | not allowed, such as a campaign sent with a test key |
| `404` | `not_found` | `resource` says what was missing |
| `404` | `no_shop` | the workspace has no shop there; with a shop on each WhatsApp number, use the number's shop. See [Shop and catalogue](references/guides/commerce-shop-and-catalogue.md) |
| `409` | `idempotency_key_reused` | see [Idempotency](references/guides/api-idempotency.md) |
| `409` | `idempotency_in_progress` | the first request with this key is still running; retry shortly |
| `409` | `outside_messaging_window` | free text on WhatsApp to a customer who last wrote more than 24 hours ago; send a template |
| `422` | `invalid_code` | a one-time code that is wrong, expired, used or unknown; `attempts_left` says how many tries remain |
| `429` | `rate_limited` | see [Rate limits](references/guides/api-rate-limits.md) |
| `429` | `resend_too_soon`, `too_many_codes`, `otp_limit_reached` | a one-time code asked for too soon or too often; wait `Retry-After` seconds. See [One-time codes](references/guides/channels-otp.md#limits) |
| `502` | `provider_rejected` | the network refused the send; it is recorded as failed and not charged |
| `503` | `provider_unavailable` | the network did not answer; check the message's status before sending again |

Unknown properties are refused, not ignored, so a misspelled field never silently does nothing:

```bash
curl https://v3.ghala.io/v1/messages \
  -H "Authorization: Bearer $GHALA_KEY" \
  -H "Content-Type: application/json" \
  -d '{"channel": "sms", "from": "ACME", "too": ["255700000001"], "type": "text", "text": "Hi"}'
```

```json
{
  "code": "unknown_field",
  "message": "the request body has a property this endpoint does not accept",
  "error": { "type": "invalid", "code": "unknown_field", "field": "too", "retryable": false }
}
```

It is `true` only for failures that are a matter of timing, such as `rate_limited` (after `Retry-After`), `idempotency_in_progress`, `provider_unavailable`, `unavailable` and `internal`. Everything else is `false`: repeating a request with a bad number will never succeed.

Our own failures and a provider's answer with a fixed sentence for the code, never internal detail. The detail is logged against the `request_id`.

## Retrying a send

- **The same key with the same request** answers the first answer again, with the header `Idempotency-Replayed: true`. Nothing is sent or charged twice.
- **The same key with a different request** is `409 idempotency_key_reused`.
- **The first request still running** is `409 idempotency_in_progress`. Retry shortly.
- **A test key's key on a live request** is `409 idempotency_key_reused`, never replayed.

## Lists

Lists answer `{"data": [...], "has_more": ...}`. A list that pages adds `next_cursor`. Ask for a page size with `?limit=`:

```bash
curl "https://v3.ghala.io/v1/messages?limit=2" \
  -H "Authorization: Bearer $GHALA_KEY"
```

```json
{
  "data": [{ "id": "ef8192ab-1882-4e84-a367-faea4cad8fb9", "status": "delivered" }, { "id": "e35ee6ec-232d-4eb3-873d-62865d48c975", "status": "sent" }],
  "next_cursor": "MjAyNi0xMS0yOFQxNzo1NDo1MS4zMTg5MDNafGUzNWVlNmVjLTIzMmQtNGViMy04NzNkLTYyODY1ZDQ4Yzk3NQ",
  "has_more": true
}
```

Pass `next_cursor` back as `?cursor=` for the next page. When it is absent or `null`, `has_more` is `false` and there are no more pages.

The inbox's and the shop's lists name the array `items` instead of `data`, with the same `next_cursor` and `has_more`.

- Treat the cursor as opaque. It encodes a position, not a page number.
- There is no `total`. Counting a large table on every page is the cost cursors exist to avoid.
- A cursor that does not decode is refused with `400`: `invalid_cursor`, or on the inbox `invalid_value` with `field: "cursor"`. Start again without one.
- `GET /v1/messages` takes `limit` up to 200, and 50 when you leave it out.

## By task

Read the guide for the task before writing code. Each one ends with its endpoints, and every endpoint has a page under `references/api/` with its request, fields and answers ([index](references/api.md)).

| Guide | What it covers |
|---|---|
| [Introduction](references/guides/get-started-introduction.md) | Ghala is one API for SMS, WhatsApp, Instagram, one-time codes, your inbox, AI agents and a shop on WhatsApp. |
| [Authentication](references/guides/get-started-authentication.md) | Your API key, how to send it, and what each scope allows. |
| [Quickstart](references/guides/get-started-quickstart.md) | Create a test key, send your first SMS through the sandbox, and read what happened to it. |
| [Test mode](references/guides/get-started-test-mode.md) | What a test key checks, the numbers with fixed outcomes, and what it cannot do. |
| [Going live](references/guides/get-started-going-live.md) | What changes with a live key, and what to check before your first real send. |
| [SMS](references/guides/channels-sms.md) | Text messages to any phone, under your approved sender ID. |
| [WhatsApp](references/guides/channels-whatsapp.md) | Send approved templates, receive your customers' messages, and answer them in your inbox. |
| [Instagram](references/guides/channels-instagram.md) | Receive direct messages on your Instagram accounts and answer them. |
| [One-time codes](references/guides/channels-otp.md) | Send a 6-digit code by SMS or WhatsApp, then check what the person typed. |
| [Voice](references/guides/channels-voice.md) | Your SemaCall calls in the Ghala inbox, beside each caller's SMS and WhatsApp, with their recordings. |
| [Inbox and replies](references/guides/conversations-inbox.md) | Read every channel's conversations in one inbox, answer customers, and take over from the bot. |
| [AI agents](references/guides/conversations-ai-agents.md) | See how Ghala's AI answers your customers' chats, and step in on a conversation when a person should. |
| [Shop and catalogue](references/guides/commerce-shop-and-catalogue.md) | Open a shop on WhatsApp, list your products and keep their stock. |
| [Orders and payments](references/guides/commerce-orders-and-payments.md) | Take an order, get it paid through a payment link, and let Ghala deliver the receipt. |
| [Message statuses](references/guides/delivery-message-statuses.md) | One set of statuses for every channel, and what each one means. |
| [Webhooks](references/guides/delivery-webhooks.md) | Get every message's status on every channel posted to your server, signed and retried. |
| [Errors](references/guides/api-errors.md) | One shape for every failure, and how to branch on it. |
| [Idempotency](references/guides/api-idempotency.md) | Retry a send safely, without sending it twice. |
| [Rate limits](references/guides/api-rate-limits.md) | How many requests your keys may make, and what happens past it. |
| [Pagination](references/guides/api-pagination.md) | Walk a long list with a cursor. |

## Check it works

`scripts/smoke.mjs` sends one SMS with a test key to the sandbox number that is always delivered, then reads its status. It refuses a live key, and needs a key with `messages:send` and `messages:read`.

```bash
GHALA_KEY=ghala_test_... node scripts/smoke.mjs ACME
```

`ACME` stands for a sender ID the workspace may use; `GET /v1/sender-ids` lists them.

Everything here comes from https://docs.ghala.io. Any page there reads as Markdown with `.md` on its address, and https://docs.ghala.io/llms.txt lists them all.
