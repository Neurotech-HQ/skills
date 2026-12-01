# Verify OTP

`POST https://v3.ghala.io/v1/otp/verify`

Check a code.

Succeeds once per request. A wrong, expired, used or unknown code all answer 422 invalid_code; 5 wrong codes end the request.

Needs a key with `otp:verify`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/otp/verify' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "otp_id": "0b8e4d72-1f5a-4c39-8e06-a2d9c7b31f45",
  "code": "482913"
}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Request body

`application/json`, required.

### Example: By otp_id

```json
{
  "otp_id": "0b8e4d72-1f5a-4c39-8e06-a2d9c7b31f45",
  "code": "482913"
}
```

### Example: By number and purpose

```json
{
  "identifier": "255712345678",
  "purpose": "login",
  "code": "482913"
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `otp_id` | string (uuid) | no |  |
| `identifier` | string | no |  |
| `purpose` | string | no |  |
| `code` | string | yes |  |

## Responses

### 200: The code matched.

```json
{
  "otp_id": "0b8e4d72-1f5a-4c39-8e06-a2d9c7b31f45",
  "verified": true,
  "purpose": "login",
  "identifier": "+255712***678",
  "channel": "whatsapp",
  "verified_at": "2026-11-30T09:16:12Z"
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

HTML: https://docs.ghala.io/docs/reference/otp/verify-otp
