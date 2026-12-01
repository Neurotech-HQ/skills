# List conversation messages

`GET https://v3.ghala.io/v1/conversations/{conversation}/messages`

A conversation's messages.

Newest first.

Needs a key with `messages:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/conversations/5d2a7f90-8e14-4b6c-9f31-a7c0e4b2d815/messages' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `conversation` | path | yes | string (uuid) | The conversation's id. Example: `5d2a7f90-8e14-4b6c-9f31-a7c0e4b2d815` |
| `cursor` | query | no | string |  |
| `limit` | query | no | integer |  |
| `mark_read` | query | no | boolean | The first page marks the thread read unless false. Example: `true` |

## Responses

### 200: A page of messages.

```json
{
  "items": [
    {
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

HTML: https://docs.ghala.io/docs/reference/conversations/list-conversation-messages
