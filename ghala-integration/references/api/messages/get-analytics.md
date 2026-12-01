# Get analytics

`GET https://v3.ghala.io/v1/analytics`

Activity over a period.

Days are counted in East Africa Time. Deltas compare with the equal-length window before, and are null when it had nothing.

Needs a key with `messages:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/analytics' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `period` | query | no | string | Example: `today` |
| `from` | query | no | string (date) | The first day of a picked range, given with `to`; it takes the place of `period`. |
| `to` | query | no | string (date) | The last day of a picked range, included. A range is at most 731 days. |
| `channel` | query | no | string | One channel, as `GET /channels` lists them (`sms`, `whatsapp`, ...); every channel when absent. Any other is `400 invalid_value`. |

## Responses

### 200: Totals, the change from the window before, a series and breakdowns.

```json
{
  "range": {
    "period": "today",
    "from": "2026-11-01",
    "to": "2026-11-30",
    "previous_from": "2026-10-02",
    "previous_to": "2026-10-31",
    "granularity": "day",
    "tz": "Africa/Dar_es_Salaam"
  },
  "totals": {
    "messages": 214,
    "delivered": 203,
    "failed": 11,
    "parts": 230,
    "spend_minor": 460000,
    "new_contacts": 9
  },
  "previous": {
    "messages": 214,
    "delivered": 203,
    "failed": 11,
    "parts": 230,
    "spend_minor": 460000,
    "new_contacts": 9
  },
  "deltas": {
    "messages_pct": 12.5,
    "delivered_pct": 3.1,
    "failed_pct": -18.4,
    "spend_pct": 9.7,
    "new_contacts_pct": 22
  },
  "series": [
    {
      "messages": 214,
      "delivered": 203,
      "failed": 11,
      "parts": 230,
      "spend_minor": 460000,
      "new_contacts": 9,
      "bucket": "2026-11-30"
    }
  ],
  "breakdowns": {
    "messages_by_status": {
      "queued": 0,
      "sent": 24,
      "delivered": 1180,
      "read": 642,
      "failed": 18,
      "expired": 2,
      "unknown": 0,
      "received": 214
    },
    "messages_by_source": {
      "campaigns": 1520,
      "one-off": 346
    }
  }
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

HTML: https://docs.ghala.io/docs/reference/messages/get-analytics
