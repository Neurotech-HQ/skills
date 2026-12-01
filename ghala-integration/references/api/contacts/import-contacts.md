# Import contacts

`POST https://v3.ghala.io/v1/contacts/import`

Import many contacts at once.

JSON, or a CSV file sent as `text/csv` with the group in `?group_id=`.
Up to 10,000 rows; a CSV file may be up to 16 MiB. Every row is
imported or refused on its own.

Needs a key with `contacts:write`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/contacts/import' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "group_id": "7a1d9e42-0c3b-4f85-b6d2-19e4c7a05f88",
  "contacts": [
    {
      "phone": "255712345678",
      "name": "Amani Juma",
      "email": "amani@example.com",
      "attributes": {
        "city": "Dar es Salaam"
      }
    },
    {
      "phone": "255754000111",
      "name": "Neema Mushi",
      "attributes": {
        "city": "Arusha"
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
| `group_id` | query | no | string (uuid) | For a CSV upload, the group to add every row to. |

## Request body

`application/json`, required.

### Example: Two contacts into a group

```json
{
  "group_id": "7a1d9e42-0c3b-4f85-b6d2-19e4c7a05f88",
  "contacts": [
    {
      "phone": "255712345678",
      "name": "Amani Juma",
      "email": "amani@example.com",
      "attributes": {
        "city": "Dar es Salaam"
      }
    },
    {
      "phone": "255754000111",
      "name": "Neema Mushi",
      "attributes": {
        "city": "Arusha"
      }
    }
  ]
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `group_id` | string (uuid) | no | The group every row is added to. |
| `contacts` | object[] | yes |  |

## Responses

### 200: Every row was imported.

```json
{
  "created": 3,
  "updated": 1,
  "added_to_group": 4,
  "failed": 1,
  "failures": [
    {
      "line": 5,
      "phone": "07123",
      "code": "invalid_address",
      "error": "\"07123\" is not a valid phone number"
    }
  ]
}
```

### 207: Some rows were not imported; `failures` says which.

```json
{
  "created": 3,
  "updated": 1,
  "added_to_group": 4,
  "failed": 1,
  "failures": [
    {
      "line": 5,
      "phone": "07123",
      "code": "invalid_address",
      "error": "\"07123\" is not a valid phone number"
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

HTML: https://docs.ghala.io/docs/reference/contacts/import-contacts
