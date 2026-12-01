# Get usage

`GET https://v3.ghala.io/v1/usage`

Metered messages over a period, per number.

Every message sent or received, counted per number and grouped by usage kind, direction and whether the provider bills it. Test sends are left out. The period defaults to the 30 days ending now, and is at most 366 days. Metered only: what you are charged is the wallet's.

Needs a key with `messages:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/usage' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `from` | query | no | string | A date or an RFC 3339 time |
| `to` | query | no | string | A date or an RFC 3339 time |
| `number` | query | no | string | One number: a sender ID or a WhatsApp phone_number_id. |

## Responses

### 200: The workspace's totals, and each number's.

```json
{
  "from": "2026-11-01T00:00:00+03:00",
  "to": "2026-12-01T00:00:00+03:00",
  "number": "255745100200",
  "totals": [
    {
      "kind": "whatsapp/marketing",
      "direction": "outbound",
      "billable": true,
      "messages": 1250,
      "units": 1250,
      "charged_minor": 2500000
    }
  ],
  "numbers": [
    {
      "number": "255745100200",
      "totals": [
        {
          "kind": "whatsapp/marketing",
          "direction": "outbound",
          "billable": true,
          "messages": 1250,
          "units": 1250,
          "charged_minor": 2500000
        }
      ]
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

HTML: https://docs.ghala.io/docs/reference/messages/get-usage
