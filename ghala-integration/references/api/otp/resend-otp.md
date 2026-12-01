# Resend OTP

`POST https://v3.ghala.io/v1/otp/resend`

Send the open code again.

A new code on each channel of the number's open request, which keeps its otp_id, expiry and attempts. 30 seconds apart per channel.

Needs a key with `otp:send`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/otp/resend' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "identifier": "255712345678",
  "purpose": "login",
  "channels": [
    "whatsapp",
    "sms"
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

### Example: By number and purpose

```json
{
  "identifier": "255712345678",
  "purpose": "login",
  "channels": [
    "whatsapp",
    "sms"
  ]
}
```

### Example: By otp_id

```json
{
  "otp_id": "0b8e4d72-1f5a-4c39-8e06-a2d9c7b31f45",
  "channels": [
    "sms"
  ]
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `identifier` | string | no |  |
| `otp_id` | string (uuid) | no |  |
| `purpose` | string | no |  |
| `channels` | string[] | no |  |

## Responses

### 201: The request and how each channel went.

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

HTML: https://docs.ghala.io/docs/reference/otp/resend-otp
