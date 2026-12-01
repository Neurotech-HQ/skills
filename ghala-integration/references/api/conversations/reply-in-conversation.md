# Reply in conversation

`POST https://v3.ghala.io/v1/conversations/{conversation}/messages`

Answer the customer.

On the conversation's own channel, in the shape it takes. WhatsApp: text, media by https link (image, document, video, audio for a voice note) or an approved template. Outside the 24 hours only a template goes. Instagram: InstagramContent; within 24 hours of the person's last message, then a person in the inbox for 7 days; a test key is refused. A person answering pauses the bot for the number's takeover window; audited without the message. Send an Idempotency-Key: without one each request is a new send.

Needs a key with `messages:send`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/conversations/5d2a7f90-8e14-4b6c-9f31-a7c0e4b2d815/messages' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Idempotency-Key: b7e2c9d4-6a1f-4e83-9c05-2d8f7a1b3e60' \
  -H 'Content-Type: application/json' \
  -d '{
  "type": "text",
  "content": "Asante! Your order arrives tomorrow morning."
}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `Idempotency-Key` | header | no | string | A fresh value per request; retry with the same one. The same key and request answers with the first response and `Idempotency-Replayed: true`; the same key on a different request is `409 idempotency_key_reused`; while the first is still running, `409 idempotency_in_progress`. A 5xx frees the key only when nothing reached the provider; any other answer is replayed. Kept 24 hours, per workspace. Example: `b7e2c9d4-6a1f-4e83-9c05-2d8f7a1b3e60` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |
| `conversation` | path | yes | string (uuid) | The conversation's id. Example: `5d2a7f90-8e14-4b6c-9f31-a7c0e4b2d815` |
| `cursor` | query | no | string |  |
| `limit` | query | no | integer |  |
| `mark_read` | query | no | boolean | The first page marks the thread read unless false. Example: `true` |

## Request body

`application/json`, required.

### Example: WhatsApp text

```json
{
  "type": "text",
  "content": "Asante! Your order arrives tomorrow morning."
}
```

### Example: WhatsApp image

```json
{
  "type": "image",
  "url": "https://cdn.example.com/menu.jpg",
  "caption": "This week's menu"
}
```

### Example: WhatsApp template, outside 24 hours

```json
{
  "type": "template",
  "template_name": "order_shipped",
  "language": "en",
  "components": [
    {
      "type": "body",
      "parameters": [
        {
          "type": "text",
          "text": "Amani"
        },
        {
          "type": "text",
          "text": "1042"
        }
      ]
    }
  ]
}
```

### Example: Instagram text

```json
{
  "type": "text",
  "text": "Asante! Your order arrives tomorrow morning."
}
```

## Responses

### 201: The message, sent.

```json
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

### 409: A WhatsApp failure., "WhatsApp".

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

### 502: A WhatsApp failure., "WhatsApp".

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

HTML: https://docs.ghala.io/docs/reference/conversations/reply-in-conversation
