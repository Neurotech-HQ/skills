# Add group members

`POST https://v3.ghala.io/v1/groups/{id}/members`

Add contacts to a group.

Idempotent. `phones` adds the contacts that already have those numbers; it does not create contacts.

Needs a key with `contacts:write`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/groups/8d3b6f21-4c9e-4a7d-b582-1e0f9a6c3d47/members' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "contact_ids": [
    "3f8c2a10-5b7e-4d21-9c44-8e1f0a6b2d31"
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

### Example: By contact id

```json
{
  "contact_ids": [
    "3f8c2a10-5b7e-4d21-9c44-8e1f0a6b2d31"
  ]
}
```

### Example: By phone number

```json
{
  "phones": [
    "255712345678",
    "255754000111"
  ]
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `contact_ids` | string (uuid)[] | no |  |
| `phones` | string[] | no |  |

## Responses

### 200: How many were added, and the numbers that would not parse.

```json
{
  "added": 2,
  "invalid": [
    "0712"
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

HTML: https://docs.ghala.io/docs/reference/groups/add-group-members
