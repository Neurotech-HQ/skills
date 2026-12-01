# Update campaign

`PATCH https://v3.ghala.io/v1/campaigns/{id}`

Change a campaign.

Fields left out stay as they were. Refused while a run is sending or paused.

Needs a key with `campaigns:write`.

## Request

```bash
curl -X PATCH 'https://v3.ghala.io/v1/campaigns/8d3b6f21-4c9e-4a7d-b582-1e0f9a6c3d47' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "name": "December offer",
  "description": "15% off for VIP customers",
  "sender_id": "PWANI",
  "body": "Habari {{first_name}}, get 15% off at Pwani Foods this week.",
  "all_contacts": false
}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `id` | path | yes | string (uuid) | A UUID; anything else is `400 invalid_id`. Example: `8d3b6f21-4c9e-4a7d-b582-1e0f9a6c3d47` |

## Request body

`application/json`, required.

### Example: Edit a draft

```json
{
  "name": "December offer",
  "description": "15% off for VIP customers",
  "sender_id": "PWANI",
  "body": "Habari {{first_name}}, get 15% off at Pwani Foods this week.",
  "all_contacts": false
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | no |  |
| `description` | string | no |  |
| `sender_id` | string | no |  |
| `body` | string | no |  |
| `all_contacts` | boolean | no |  |

## Responses

### 200: The campaign as it now is.

```json
{
  "id": "c2e5b8a1-4d7f-4a90-8b13-6f0d2e9c7a54",
  "name": "December offer",
  "description": "10% off for VIP customers",
  "sender_id": "PWANI",
  "body": "Habari {{first_name}}, get 10% off at Pwani Foods this week.",
  "status": "draft",
  "channel": "sms",
  "audiences": [
    {
      "id": "7a1d9e42-0c3b-4f85-b6d2-19e4c7a05f88",
      "name": "VIP customers",
      "description": "Bought more than 5 times this year",
      "contact_count": 128,
      "created_at": "2026-06-02T09:00:00Z"
    }
  ],
  "all_contacts": false,
  "created_at": "2026-11-28T08:30:00Z",
  "updated_at": "2026-11-29T15:10:00Z"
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

### 404: `not_found`, with `resource` naming what.

```json
{
  "code": "not_found",
  "message": "We could not find that. Check it and try again.",
  "error": {
    "type": "not_found",
    "code": "not_found",
    "reason": "We could not find that. Check it and try again.",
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

HTML: https://docs.ghala.io/docs/reference/campaigns/update-campaign
