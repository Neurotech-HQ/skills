# Replace campaign steps

`PUT https://v3.ghala.io/v1/campaigns/{id}/steps`

Replace a campaign's steps.

Every step in order. A WhatsApp step is a template the campaign's number holds as approved, with each body
placeholder mapped; an SMS step is text. Refused while a run is sending or paused.

Needs a key with `campaigns:write`.

## Request

```bash
curl -X PUT 'https://v3.ghala.io/v1/campaigns/8d3b6f21-4c9e-4a7d-b582-1e0f9a6c3d47/steps' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "steps": [
    {
      "name": "Offer",
      "message_type": "template",
      "template_name": "december_offer",
      "template_language": "en",
      "variable_mapping": {
        "body": {
          "1": "contact.first_name"
        }
      }
    },
    {
      "name": "Reminder",
      "delay_days": 2,
      "delay_hours": 0,
      "delay_minutes": 0,
      "message_type": "template",
      "template_name": "offer_reminder",
      "template_language": "en",
      "variable_mapping": {
        "body": {
          "1": "contact.first_name",
          "2": "15%"
        }
      }
    }
  ]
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

### Example: A template, then a reminder 2 days later

```json
{
  "steps": [
    {
      "name": "Offer",
      "message_type": "template",
      "template_name": "december_offer",
      "template_language": "en",
      "variable_mapping": {
        "body": {
          "1": "contact.first_name"
        }
      }
    },
    {
      "name": "Reminder",
      "delay_days": 2,
      "delay_hours": 0,
      "delay_minutes": 0,
      "message_type": "template",
      "template_name": "offer_reminder",
      "template_language": "en",
      "variable_mapping": {
        "body": {
          "1": "contact.first_name",
          "2": "15%"
        }
      }
    }
  ]
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `steps` | object[] | yes |  |

## Responses

### 200: The steps as saved.

```json
{
  "data": [
    {
      "position": 1,
      "name": "Offer",
      "delay_days": 0,
      "delay_hours": 0,
      "delay_minutes": 0,
      "message_type": "template",
      "text_content": null,
      "template_name": "december_offer",
      "template_language": "en",
      "variable_mapping": {
        "body": {
          "1": "contact.first_name"
        }
      },
      "total_sent": 128,
      "total_delivered": 121,
      "total_read": 94,
      "total_failed": 3
    }
  ]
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

HTML: https://docs.ghala.io/docs/reference/campaigns/replace-campaign-steps
