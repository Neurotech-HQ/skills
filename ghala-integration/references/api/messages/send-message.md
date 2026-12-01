# Send message

`POST https://v3.ghala.io/v1/messages`

Send one body to up to 1,000 numbers, now.

SMS by default. WhatsApp carries an approved template and nothing else:
name one from `GET /v1/messages/templates` and fill its placeholders in
order.

Instagram sends one message to one person who wrote first: `to` is
their Instagram-scoped id, from `GET /v1/conversations?channel=instagram`.
Every type goes the same way and answers `{status, job_id, parts, messages}`.
Instagram has no sandbox, so a test key sending on it is refused with `not_configured`.

Send an `Idempotency-Key`. Without one, each request is a new send, so a
retry after a timeout may send and charge twice.

Send `from` and `content`, or the older `body`, `sender_id` and
`template`. Both make the same send; one request in both is refused.

A `503 provider_unavailable` does not prove the messages were not sent.
Look for them before sending again.

Needs a key with `messages:send`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/messages' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Idempotency-Key: b7e2c9d4-6a1f-4e83-9c05-2d8f7a1b3e60' \
  -H 'Content-Type: application/json' \
  -d '{
  "channel": "sms",
  "from": "PWANI",
  "to": [
    "255712345678",
    "255754000111"
  ],
  "type": "text",
  "text": "Habari Amani, your order 1042 is on its way."
}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `Idempotency-Key` | header | no | string | A fresh value per request; retry with the same one. The same key and request answers with the first response and `Idempotency-Replayed: true`; the same key on a different request is `409 idempotency_key_reused`; while the first is still running, `409 idempotency_in_progress`. A 5xx frees the key only when nothing reached the provider; any other answer is replayed. Kept 24 hours, per workspace. Example: `b7e2c9d4-6a1f-4e83-9c05-2d8f7a1b3e60` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Request body

`application/json`, required.

### Example: SMS

```json
{
  "channel": "sms",
  "from": "PWANI",
  "to": [
    "255712345678",
    "255754000111"
  ],
  "type": "text",
  "text": "Habari Amani, your order 1042 is on its way."
}
```

### Example: WhatsApp template

```json
{
  "channel": "whatsapp",
  "to": [
    "255712345678"
  ],
  "type": "template",
  "template": {
    "name": "order_shipped",
    "language": "en",
    "params": [
      "Amani",
      "1042"
    ]
  }
}
```

### Example: Instagram text

```json
{
  "channel": "instagram",
  "to": [
    "17841400123456789"
  ],
  "type": "text",
  "text": "Thanks for writing! Your order is ready for pickup."
}
```

### Example: Instagram quick replies

```json
{
  "channel": "instagram",
  "to": [
    "17841400123456789"
  ],
  "type": "quick_replies",
  "text": "Which size would you like?",
  "quick_replies": [
    {
      "title": "Small",
      "payload": "SIZE_S"
    },
    {
      "title": "Large",
      "payload": "SIZE_L"
    }
  ]
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `to` | string[] | yes |  |
| `from` | string | no | The sender ID, for SMS; must be approved for the workspace. |
| `content` | object | no | `text` for SMS, `template` for WhatsApp. |
| `body` | string | no | The text, for SMS. The older shape of `content`. |
| `sender_id` | string | no | For SMS; must be approved for the workspace. The older shape of `from`. |
| `channel` | string | no | A channel from `GET /v1/channels`. |
| `type` | string | no | The unified form's kind of content. Instagram takes text, quick_replies, image, video, audio, file, reaction and cards. |
| `text` | string | no | The text, when `type` is `text` or `quick_replies`. Instagram: 1 to 1000 bytes. |
| `url` | string (uri) | no | Instagram image, video, audio or file: an https link, up to 2048 bytes. |
| `message_id` | string | no | Instagram reaction: the message reacted to. |
| `emoji` | string | no | Instagram reaction: the reaction; empty takes it away. |
| `quick_replies` | object[] | no | Instagram, with text: up to 13 buttons. Also taken on `type: text`. |
| `cards` | object[] | no | Instagram cards: 1 to 10. |
| `template` | one of several | no | For WhatsApp, a name from `GET /v1/messages/templates`; in the unified form, `{name, language, params}`. |
| `template_language` | string | no | Ignored; the language is the one the operator set up. |
| `template_params` | string[] | no | Fill the template's placeholders in the order it declares them. |

## Responses

### 201: The provider accepted the send.

```json
{
  "job_id": "job_7f3a9c21",
  "status": "queued",
  "messages": [
    {
      "id": "d6a1f3c8-2b9e-4e71-8c05-4f7a9b2e1d63",
      "phone": "255712345678",
      "body": "Habari Amani, your order 1042 is on its way.",
      "content": {
        "type": "text",
        "text": "Habari Amani, your order 1042 is on its way."
      },
      "parts": 1,
      "sender_id": "PWANI",
      "from": "PWANI",
      "channel": "sms",
      "provider_message_id": "job_7f3a9c21",
      "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68",
      "status": "delivered",
      "price_minor": 2000,
      "submitted_at": "2026-11-30T09:15:01Z",
      "delivered_at": "2026-11-30T09:15:04Z",
      "read_at": null,
      "created_at": "2026-11-30T09:15:00Z",
      "test": false
    }
  ],
  "invalid": [
    "0712"
  ],
  "suppressed": [
    "255754000111"
  ],
  "parts": 2,
  "charged_minor": 4000
}
```

### 400: The request is wrong. `code` says how and `field` which input.

```json
{
  "code": "missing_field",
  "message": "A required value is missing. Add it and try again.",
  "error": {
    "type": "invalid",
    "code": "missing_field",
    "reason": "A required value is missing. Add it and try again.",
    "field": "to",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 401: `unauthorized`: no key, or a malformed, unknown, revoked or expired one. Every reason answers alike.

```json
{
  "code": "unauthorized",
  "message": "an api key is required",
  "error": {
    "type": "unauthorized",
    "code": "unauthorized",
    "reason": "an api key is required",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 402: `insufficient_funds`: the wallet cannot cover it.

```json
{
  "code": "insufficient_funds",
  "message": "Your balance is too low for this. Top up and try again.",
  "error": {
    "type": "payment_required",
    "code": "insufficient_funds",
    "reason": "Your balance is too low for this. Top up and try again.",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 403: `insufficient_scope` when the key lacks the scope; `sender_id_not_approved` or `forbidden` otherwise.

```json
{
  "code": "insufficient_scope",
  "message": "this needs the messages:send scope",
  "error": {
    "type": "forbidden",
    "code": "insufficient_scope",
    "reason": "this needs the messages:send scope",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 409: `invalid_state`, `already_exists`, `idempotency_key_reused` or `idempotency_in_progress`.

```json
{
  "code": "invalid_state",
  "message": "This cannot be done in its current state.",
  "error": {
    "type": "conflict",
    "code": "invalid_state",
    "reason": "This cannot be done in its current state.",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 429: `rate_limited`: the workspace's keys made more requests this minute than its limit.

```json
{
  "code": "rate_limited",
  "message": "Too many requests. Wait a moment and try again.",
  "error": {
    "type": "rate_limited",
    "code": "rate_limited",
    "reason": "Too many requests. Wait a moment and try again.",
    "retryable": true,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 502: `provider_rejected`: the provider refused; nothing is charged.

```json
{
  "code": "provider_rejected",
  "message": "The provider did not accept this request. Check the details and try again.",
  "error": {
    "type": "upstream",
    "code": "provider_rejected",
    "reason": "The provider did not accept this request. Check the details and try again.",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 503: `provider_unavailable` or `unavailable`: a matter of timing; retryable.

```json
{
  "code": "provider_unavailable",
  "message": "The provider is not answering. Try again in a minute.",
  "error": {
    "type": "upstream",
    "code": "provider_unavailable",
    "reason": "The provider is not answering. Try again in a minute.",
    "retryable": true,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### default: A failure, in the error envelope.

```json
{
  "code": "internal",
  "message": "Something went wrong on our side. Try again, and if it keeps happening, contact support with the request id.",
  "error": {
    "type": "internal",
    "code": "internal",
    "reason": "Something went wrong on our side. Try again, and if it keeps happening, contact support with the request id.",
    "retryable": true,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

HTML: https://docs.ghala.io/docs/reference/messages/send-message
