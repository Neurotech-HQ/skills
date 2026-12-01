# Create shop

`POST https://v3.ghala.io/v1/commerce/shop`

Open the shop.

Needs a key with `products:write`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/commerce/shop' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "name": "Pwani Foods",
  "currency": "TZS",
  "description": "Fresh groceries delivered in Dar es Salaam.",
  "working_hours": {
    "days": [
      {
        "day": "MON",
        "open": "08:00",
        "close": "18:00"
      },
      {
        "day": "TUE",
        "open": "08:00",
        "close": "18:00"
      },
      {
        "day": "WED",
        "open": "08:00",
        "close": "18:00"
      },
      {
        "day": "THU",
        "open": "08:00",
        "close": "18:00"
      },
      {
        "day": "FRI",
        "open": "08:00",
        "close": "18:00"
      },
      {
        "day": "SAT",
        "open": "09:00",
        "close": "14:00"
      }
    ]
  },
  "delivery_info": "Same-day delivery in Dar es Salaam for TZS 3,000."
}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Request body

`application/json`, required.

### Example: A shop

```json
{
  "name": "Pwani Foods",
  "currency": "TZS",
  "description": "Fresh groceries delivered in Dar es Salaam.",
  "working_hours": {
    "days": [
      {
        "day": "MON",
        "open": "08:00",
        "close": "18:00"
      },
      {
        "day": "TUE",
        "open": "08:00",
        "close": "18:00"
      },
      {
        "day": "WED",
        "open": "08:00",
        "close": "18:00"
      },
      {
        "day": "THU",
        "open": "08:00",
        "close": "18:00"
      },
      {
        "day": "FRI",
        "open": "08:00",
        "close": "18:00"
      },
      {
        "day": "SAT",
        "open": "09:00",
        "close": "14:00"
      }
    ]
  },
  "delivery_info": "Same-day delivery in Dar es Salaam for TZS 3,000."
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | no |  |
| `currency` | string | no |  |
| `description` | string | no |  |
| `working_hours` | object | no |  |
| `delivery_info` | string | no |  |

## Responses

### 201: The shop.

```json
{
  "id": "f3a7c2e9-4b18-4d6f-9a05-e7c1b8d2f436",
  "name": "Pwani Foods",
  "description": "Fresh groceries delivered in Dar es Salaam.",
  "working_hours": {
    "days": [
      {
        "day": "MON",
        "open": "09:00",
        "close": "18:00"
      }
    ]
  },
  "delivery_info": "Same-day delivery in Dar es Salaam for TZS 3,000.",
  "slug": "pwani-foods",
  "currency": "TZS"
}
```

### 400: `unknown_field` for a property the request does not accept, `bad_request` for a broken catalogue rule, or `unsupported_currency`, `too_many_images`, `nothing_to_update`, `invalid_cursor`.

```json
{
  "code": "unknown_field",
  "message": "The request names a field this action does not take. Remove it and try again.",
  "error": {
    "type": "invalid",
    "code": "unknown_field",
    "reason": "The request names a field this action does not take. Remove it and try again.",
    "field": "colour",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 401: `unauthorized`: no key or session, or one that no longer works.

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

### 403: `insufficient_scope` when the key lacks the scope; `forbidden` for a test key changing the shop, or using a number.

```json
{
  "code": "insufficient_scope",
  "message": "this needs the products:write scope",
  "error": {
    "type": "forbidden",
    "code": "insufficient_scope",
    "reason": "this needs the products:write scope",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 404: `no_shop` before there is one, `resource_missing` for a product, variant or order, `not_found` for a number.

```json
{
  "code": "no_shop",
  "message": "There is no shop yet. Create one first.",
  "error": {
    "type": "not_found",
    "code": "no_shop",
    "reason": "There is no shop yet. Create one first.",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 409: `shop_exists`, `last_variant`, `invalid_transition` or `stock_untracked`.

```json
{
  "code": "shop_exists",
  "message": "There is already a shop here.",
  "error": {
    "type": "conflict",
    "code": "shop_exists",
    "reason": "There is already a shop here.",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 413: `file_too_large`: over 10 MB, or a JSON body over 1 MiB.

```json
{
  "code": "file_too_large",
  "message": "The file is too large. Upload one of at most 10 MB.",
  "error": {
    "type": "invalid",
    "code": "file_too_large",
    "reason": "The file is too large. Upload one of at most 10 MB.",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 422: `validation_error` for a field outside its shape, `stock_insufficient` or `stock_note_required`.

```json
{
  "code": "validation_error",
  "message": "A value is not allowed. Check it and try again.",
  "error": {
    "type": "invalid",
    "code": "validation_error",
    "reason": "A value is not allowed. Check it and try again.",
    "field": "price",
    "retryable": false,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### 429: `rate_limited`: the workspace's keys made more requests this minute than its limit.

```json
{
  "code": "rate_limited",
  "message": "Too many requests. Wait a moment and try again.",
  "error": {
    "type": "rate_limited",
    "code": "rate_limited",
    "reason": "Too many requests. Wait a moment and try again.",
    "retryable": true,
    "request_id": "4f9a2c7e1b3d48e6a05c9d2f7e1b3a68"
  }
}
```

### default: A commerce failure., "Commerce".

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

HTML: https://docs.ghala.io/docs/reference/commerce/create-shop
