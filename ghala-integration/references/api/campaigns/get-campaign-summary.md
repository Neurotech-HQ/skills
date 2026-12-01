# Get campaign summary

`GET https://v3.ghala.io/v1/campaigns/summary`

Campaigns counted by status.

Needs a key with `campaigns:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/campaigns/summary' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `period` | query | no | string | Example: `today` |
| `since` | query | no | string (date-time) | Created at or after this time; instead of period. |
| `until` | query | no | string (date-time) | Created before this time; instead of period. |
| `channel` | query | no | string | Keeps campaigns on that channel. Example: `sms` |
| `sender_id` | query | no | string | Sent from this sender ID. |
| `run_type` | query | no | string | Campaigns with a run of this type. Example: `single` |
| `group_id` | query | no | string (uuid) | Campaigns whose audience includes this group. |

## Responses

### 200: The total, and a count for every status.

```json
{
  "total": 30,
  "by_status": {
    "draft": 2,
    "configured": 1,
    "scheduled": 3,
    "running": 1,
    "paused": 0,
    "completed": 14,
    "failed": 0,
    "cancelled": 1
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

HTML: https://docs.ghala.io/docs/reference/campaigns/get-campaign-summary
