# Create or update contact

`POST https://v3.ghala.io/v1/contacts`

Create a contact, or merge into the one with the same number.

Attributes merge. Every group in `group_ids` must exist, or nothing is written.

Needs a key with `contacts:write`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/contacts' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "phone": "255712345678",
  "name": "Amani Juma",
  "email": "amani@example.com",
  "attributes": {
    "city": "Dar es Salaam",
    "plan": "gold"
  },
  "group_ids": [
    "7a1d9e42-0c3b-4f85-b6d2-19e4c7a05f88"
  ]
}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Request body

`application/json`, required.

### Example: A contact

```json
{
  "phone": "255712345678",
  "name": "Amani Juma",
  "email": "amani@example.com",
  "attributes": {
    "city": "Dar es Salaam",
    "plan": "gold"
  },
  "group_ids": [
    "7a1d9e42-0c3b-4f85-b6d2-19e4c7a05f88"
  ]
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `phone` | string | yes |  |
| `name` | string | no |  |
| `email` | string | no |  |
| `attributes` | object | no | Values may be strings, numbers or booleans; they are stored as text. |
| `group_ids` | string (uuid)[] | no |  |
| `opt_in_source` | string | no | form when the person agreed on a form. A new contact records api otherwise. |

## Responses

### 200: Merged into an existing contact.

```json
{
  "id": "3f8c2a10-5b7e-4d21-9c44-8e1f0a6b2d31",
  "phone": "255712345678",
  "name": "Amani Juma",
  "email": "amani@example.com",
  "attributes": {
    "city": "Dar es Salaam",
    "plan": "gold"
  },
  "suppression": "opt_out",
  "identities": [
    {
      "id": "c91e4b27-5d3a-4f68-a0b2-7e8d1c9f6a34",
      "channel": "whatsapp",
      "address": "255712345678",
      "display": "Amani Juma",
      "created_at": "2026-03-14T10:22:05Z"
    }
  ],
  "opted_in_at": "2026-03-14T09:12:00Z",
  "opt_in_source": "import",
  "created_at": "2026-03-14T10:22:05Z",
  "updated_at": "2026-11-28T16:40:11Z"
}
```

### 201: Created.

```json
{
  "id": "3f8c2a10-5b7e-4d21-9c44-8e1f0a6b2d31",
  "phone": "255712345678",
  "name": "Amani Juma",
  "email": "amani@example.com",
  "attributes": {
    "city": "Dar es Salaam",
    "plan": "gold"
  },
  "suppression": "opt_out",
  "identities": [
    {
      "id": "c91e4b27-5d3a-4f68-a0b2-7e8d1c9f6a34",
      "channel": "whatsapp",
      "address": "255712345678",
      "display": "Amani Juma",
      "created_at": "2026-03-14T10:22:05Z"
    }
  ],
  "opted_in_at": "2026-03-14T09:12:00Z",
  "opt_in_source": "import",
  "created_at": "2026-03-14T10:22:05Z",
  "updated_at": "2026-11-28T16:40:11Z"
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

HTML: https://docs.ghala.io/docs/reference/contacts/upsert-contact
