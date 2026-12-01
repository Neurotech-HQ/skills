# List blocks

`GET https://v3.ghala.io/v1/blocks`

The blocks this server carries.

No key needed.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/blocks'
```

## Responses

### 200: Each block's name, which is also its path under /v1.

```json
{
  "data": [
    {
      "name": "whatsapp"
    }
  ]
}
```

HTML: https://docs.ghala.io/docs/reference/reference/list-blocks
