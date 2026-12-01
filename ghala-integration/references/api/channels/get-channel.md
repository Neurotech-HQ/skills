# Get channel

`GET https://v3.ghala.io/v1/channels/{channel}`

One channel.

Needs a key with `messages:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/channels/whatsapp' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `channel` | path | yes | string | Example: `whatsapp` |

## Responses

### 200: The channel.

```json
{
  "id": "whatsapp",
  "name": "WhatsApp",
  "connection": "sender_id",
  "campaigns": true,
  "types": [
    "text"
  ],
  "connected": true,
  "accounts": [
    {
      "id": "109876543210987",
      "display": "+255 745 100 200",
      "status": "connected",
      "created_at": "2026-02-03T08:00:00Z"
    }
  ]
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

HTML: https://docs.ghala.io/docs/reference/channels/get-channel
