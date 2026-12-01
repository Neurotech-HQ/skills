# Get WhatsApp number health

`GET https://v3.ghala.io/v1/channels/whatsapp/numbers/{number}/health`

A WhatsApp number's health.

Healthy, watch or at risk, why, and two or three things to do; today's budget, the stop rate and recent pauses. Reads only what Ghala stores.

Needs a key with `numbers:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/channels/whatsapp/numbers/109876543210987/health' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `number` | path | yes | string | The number's `id`, or its `phone_number_id`. Example: `109876543210987` |

## Responses

### 200: The number's health.

```json
{
  "status": "watch",
  "reasons": [
    "Some customers are blocking or reporting your messages."
  ],
  "actions": [
    "Send campaigns less often, and only to people who expect them.",
    "Your number is warming up: you can send to 180 people today."
  ],
  "marketing_budget_today": {
    "limit": 250,
    "used": 70,
    "contact_cap": 2,
    "warming_up": true,
    "warmup_day": 3
  },
  "stop_rate": 0.012,
  "pauses": [
    {
      "action": "paused",
      "reason": "This number's quality is low, so its campaigns are paused to keep it from being restricted.",
      "campaign_id": "8d3b6f21-4c9e-4a7d-b582-1e0f9a6c3d47",
      "campaign_name": "December offer",
      "at": "2026-11-24T10:15:00Z"
    }
  ]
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

HTML: https://docs.ghala.io/docs/reference/whatsapp/get-whatsapp-number-health
