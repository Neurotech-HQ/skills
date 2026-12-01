# List conversations

`GET https://v3.ghala.io/v1/conversations`

The inbox.

One inbox for every channel, newest first, each with its last message, unread count and 24 hour window.

Needs a key with `messages:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/conversations' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `channel` | query | no | string | One channel, such as whatsapp; every channel when absent. |
| `contact` | query | no | string | One contact: their id, or their number or address on the channel. |
| `unread` | query | no | boolean | Only conversations with unread messages. |
| `phone_number_id` | query | no | string | One connected number. |
| `status` | query | no | string | Example: `open` |
| `q` | query | no | string | A name, a WhatsApp profile name or a number in any spelling; under 2 characters is ignored. |
| `cursor` | query | no | string |  |
| `limit` | query | no | integer |  |

## Responses

### 200: A page of conversations.

```json
{
  "items": [
    {
      "id": "5d2a7f90-8e14-4b6c-9f31-a7c0e4b2d815",
      "phone_number_id": "109876543210987",
      "channel": "whatsapp",
      "contact": {
        "id": "3f8c2a10-5b7e-4d21-9c44-8e1f0a6b2d31",
        "identity_id": "c91e4b27-5d3a-4f68-a0b2-7e8d1c9f6a34",
        "phone_number": "255712345678",
        "name": "Amani Juma"
      },
      "last_message": {
        "id": "8a3f5c1e-6d27-4b90-a4e3-2c1f8d7b6e05",
        "direction": "inbound",
        "message_type": "text",
        "content": "Yes, we have the 5 kg rice in stock. Shall I reserve a bag for you?",
        "status": "read",
        "error_message": null,
        "wa_message_id": "wamid.HBgMMjU1NzEyMzQ1Njc4FQIAERgSN0YzQTlDMjFCNEQ4RTYwQTUA",
        "provider_message_id": "wamid.HBgMMjU1NzEyMzQ1Njc4FQIAERgSN0YzQTlDMjFCNEQ4RTYwQTUA",
        "media_url": null,
        "media_mime_type": null,
        "sent_at": "2026-11-30T09:13:05Z",
        "delivered_at": "2026-11-30T09:13:07Z",
        "read_at": "2026-11-30T09:14:20Z",
        "failed_at": null
      },
      "unread_count": 2,
      "status": "open",
      "last_message_at": "2026-11-30T09:12:40Z",
      "can_send_freeform": true,
      "freeform_window_expires_at": "2026-12-01T09:12:40Z",
      "human_takeover": false,
      "auto_reply_paused_until": null
    }
  ],
  "next_cursor": "eyJpZCI6IjNmOGMyYTEwIn0",
  "has_more": true
}
```

### 400: A WhatsApp failure., "WhatsApp".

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

HTML: https://docs.ghala.io/docs/reference/conversations/list-conversations
