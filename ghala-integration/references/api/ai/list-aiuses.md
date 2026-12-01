# List AI uses

`GET https://v3.ghala.io/v1/ai/uses`

Each AI use that answers chats, as this workspace set it.

Needs a key with `ai:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/ai/uses' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Responses

### 200: The uses; one the workspace never set is off.

```json
{
  "data": [
    {
      "use": "sales",
      "enabled": true,
      "owner_notes": "We deliver in Dar es Salaam only. Orders after 4 pm go out the next morning.",
      "tone": "friendly"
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

HTML: https://docs.ghala.io/docs/reference/ai/list-aiuses
