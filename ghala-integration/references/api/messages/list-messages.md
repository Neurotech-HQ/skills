# List messages

`GET https://v3.ghala.io/v1/messages`

Message history.

Needs a key with `messages:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/messages' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `status` | query | no | string | Example: `queued` |
| `campaign_id` | query | no | string (uuid) |  |
| `phone` | query | no | string |  |
| `request_id` | query | no | string | The X-Request-Id of the send that wrote them, or the campaign batch. |
| `channel` | query | no | string | One channel, as `GET /channels` lists them (`sms`, `whatsapp`, ...); every channel when absent. Any other is `400 invalid_value`. |
| `since` | query | no | string (date-time) | Created at or after this time. |
| `until` | query | no | string (date-time) | Created before this time. |
| `test` | query | no | boolean | Lists test messages instead of live ones. Always true for a test key. Example: `false` |
| `limit` | query | no | integer | Example: `50` |
| `cursor` | query | no | string | The `next_cursor` of the previous page. Opaque. |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Responses

### 200: A page of messages, newest first.

```json
{
  "data": [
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
  "next_cursor": "eyJpZCI6IjNmOGMyYTEwIn0",
  "has_more": true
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

HTML: https://docs.ghala.io/docs/reference/messages/list-messages
