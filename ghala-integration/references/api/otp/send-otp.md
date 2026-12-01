# Send OTP

`POST https://v3.ghala.io/v1/otp`

Send a one-time code.

A different 6-digit code on each listed channel; a channel that can not send is refused on its own, and nothing is charged for it. Sending again to the same number and purpose ends the open code.

Needs a key with `otp:send`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/otp' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Idempotency-Key: b7e2c9d4-6a1f-4e83-9c05-2d8f7a1b3e60' \
  -H 'Content-Type: application/json' \
  -d '{
  "identifier": "255712345678",
  "channels": [
    "whatsapp",
    "sms"
  ],
  "purpose": "login",
  "ttl_seconds": 300,
  "sender_id": "PWANI",
  "app_name": "Pwani Foods",
  "language": "en",
  "country": "TZ"
}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `Idempotency-Key` | header | no | string | Example: `b7e2c9d4-6a1f-4e83-9c05-2d8f7a1b3e60` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Request body

`application/json`, required.

### Example: WhatsApp and SMS

```json
{
  "identifier": "255712345678",
  "channels": [
    "whatsapp",
    "sms"
  ],
  "purpose": "login",
  "ttl_seconds": 300,
  "sender_id": "PWANI",
  "app_name": "Pwani Foods",
  "language": "en",
  "country": "TZ"
}
```

### Example: SMS only

```json
{
  "identifier": "0712345678",
  "channels": [
    "sms"
  ],
  "purpose": "signup",
  "language": "sw",
  "country": "TZ"
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `identifier` | string | yes | The phone number, E.164 or national in country. |
| `channels` | string[] | yes |  |
| `purpose` | string | no |  |
| `ttl_seconds` | integer | no |  |
| `sender_id` | string | no | An approved sender ID for SMS; the workspace's first one when left out. |
| `app_name` | string | no |  |
| `language` | string | no |  |
| `country` | string | no | ISO 3166 alpha-2 a national number is read in; the workspace's when left out. |

## Responses

### 201: The request, its id and how each channel went.

```json
{
  "otp_id": "0b8e4d72-1f5a-4c39-8e06-a2d9c7b31f45",
  "expires_at": "2026-11-30T09:20:00Z",
  "channels": [
    {
      "channel": "whatsapp",
      "status": "sent"
    },
    {
      "channel": "sms",
      "status": "refused",
      "code": "sender_id_not_approved",
      "reason": "This sender ID is not approved for your workspace yet. Use an approved one."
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

HTML: https://docs.ghala.io/docs/reference/otp/send-otp
