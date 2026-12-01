# Get WhatsApp number

`GET https://v3.ghala.io/v1/channels/whatsapp/numbers/{number}`

One WhatsApp number.

A number the workspace has connected.

Needs a key with `numbers:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/channels/whatsapp/numbers/109876543210987' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `number` | path | yes | string | The number's `id`, or its `phone_number_id`. Example: `109876543210987` |

## Responses

### 200: The number.

```json
{
  "id": "4e7b2d91-3a6c-4f05-8e2d-b19c7a5f3e68",
  "phone_number_id": "109876543210987",
  "display_phone_number": "+255 745 100 200",
  "verified_name": "Pwani Foods",
  "waba_id": "102938475610293",
  "business_id": "564738291056473",
  "disconnected_at": null,
  "created_at": "2026-02-03T08:00:00Z",
  "updated_at": "2026-11-20T12:00:00Z",
  "has_access_token": true,
  "connection_status": "NOT_CONNECTED",
  "registration_status": "SUCCESS",
  "onboarding_method": "NEW_WHATSAPP_ACCOUNT",
  "live": true,
  "action_required": "ENTER_PIN",
  "registration_error": null,
  "template_sync_error": null,
  "has_registration_pin": true,
  "account_blocked_at": null,
  "account_block_reason": null,
  "quality_rating": "GREEN",
  "messaging_limit_tier": "TIER_1K",
  "messaging_limit_lowered_at": null
}
```

### 401: A WhatsApp failure., "WhatsApp".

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

### 403: A WhatsApp failure., "WhatsApp".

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

### 404: A WhatsApp failure., "WhatsApp".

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

### default: A WhatsApp failure., "WhatsApp".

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

HTML: https://docs.ghala.io/docs/reference/whatsapp/get-whatsapp-number
