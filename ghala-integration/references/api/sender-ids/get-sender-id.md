# Get sender ID

`GET https://v3.ghala.io/v1/sender-ids/{id}`

One request in full.

The request with its status, the question asked when it is `needs_info`,
its documents, the notices sent about it and the workspace's replies.
A label of another workspace answers `404`.

Needs a key with `sender_ids:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/sender-ids/8d3b6f21-4c9e-4a7d-b582-1e0f9a6c3d47' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `id` | path | yes | string (uuid) | A UUID; anything else is `400 invalid_id`. Example: `8d3b6f21-4c9e-4a7d-b582-1e0f9a6c3d47` |

## Responses

### 200: The request.

```json
{
  "id": "2b5d8e14-7c3a-4e96-b1f0-9a6c3d2e7f81",
  "label": "PWANI",
  "country_code": "TZ",
  "status": "active",
  "access": "owned",
  "owned": true,
  "purpose": "Order updates for our customers",
  "use_cases": [
    "transactional"
  ],
  "request_id": "48213",
  "provider_status": "approved",
  "compliance_missing": [],
  "approved_at": "2026-04-02T11:30:00Z",
  "expires_at": "2027-04-02T11:30:00Z",
  "created_at": "2026-03-28T08:12:00Z",
  "documents": [
    {
      "id": "6a2f9d14-8c3b-4e70-b5a1-d0e7c4f92b38",
      "doc_key": "tin",
      "file_name": "tin-certificate.pdf",
      "content_type": "application/pdf",
      "created_at": "2026-03-28T08:14:00Z"
    }
  ],
  "notices": [
    {
      "kind": "sender.received",
      "channels": [
        "sms"
      ],
      "outcome": "sending",
      "queued_at": "2026-04-02T11:30:01Z",
      "sent_at": "2026-04-02T11:30:03Z"
    }
  ],
  "replies": [
    {
      "id": "b8e1c5a3-2f94-4d07-9c6e-3a7d1f8b0e52",
      "question": "Please upload your TIN certificate.",
      "note": "Uploaded the TIN certificate.",
      "changed": [
        "purpose"
      ],
      "created_at": "2026-03-30T10:05:00Z"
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

HTML: https://docs.ghala.io/docs/reference/sender-ids/get-sender-id
