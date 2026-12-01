# Create order

`POST https://v3.ghala.io/v1/commerce/shop/orders`

Place an order.

The server prices every line; a line that sends a price is refused with 400 unknown_field. Tracked stock is taken now.

Needs a key with `orders:write`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/commerce/shop/orders' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "items": [
    {
      "product_id": "e8c13b5a-9f02-4d6e-8a71-3b5d0c9f4e27",
      "quantity": 2
    },
    {
      "product_id": "2c7f4a91-6e38-4b0d-9a15-d4e82b6c0f73",
      "variant_id": "1f6e9d38-7b2c-4a05-b9e4-c83a1d07f652",
      "quantity": 1
    }
  ],
  "customer_name": "Amani Juma",
  "customer_phone": "255712345678",
  "note": "Deliver after 5 pm"
}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Request body

`application/json`, required.

### Example: An order

```json
{
  "items": [
    {
      "product_id": "e8c13b5a-9f02-4d6e-8a71-3b5d0c9f4e27",
      "quantity": 2
    },
    {
      "product_id": "2c7f4a91-6e38-4b0d-9a15-d4e82b6c0f73",
      "variant_id": "1f6e9d38-7b2c-4a05-b9e4-c83a1d07f652",
      "quantity": 1
    }
  ],
  "customer_name": "Amani Juma",
  "customer_phone": "255712345678",
  "note": "Deliver after 5 pm"
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | object[] | yes |  |
| `customer_name` | string | no |  |
| `customer_phone` | string | no |  |
| `note` | string | no |  |

## Responses

### 201: The order.

```json
{
  "id": "a47d0e29-3c61-4f8b-9d52-e06b8f1c3a94",
  "status": "PENDING",
  "payment_status": "UNPAID",
  "currency": "TZS",
  "total": "1500.00",
  "customer_name": "Amani Juma",
  "customer_phone": "255712345678",
  "channel": "whatsapp",
  "notes": "Deliver after 5 pm",
  "credential_id": "109876543210987",
  "contact_id": "3f8c2a10-5b7e-4d21-9c44-8e1f0a6b2d31",
  "items": [
    {
      "name": "Basmati rice 5 kg",
      "product_id": "e8c13b5a-9f02-4d6e-8a71-3b5d0c9f4e27",
      "image": "https://cdn.example.com/rice-5kg.jpg",
      "digital": false,
      "variant_id": null,
      "variant_label": null,
      "quantity": 2,
      "unit": "PIECE",
      "unit_price": "1500.00",
      "line_total": "1500.00"
    }
  ],
  "created_at": "2026-11-30T08:55:12Z",
  "paid_at": "2026-11-30T09:02:47Z",
  "receipts": [
    {
      "provider": "ghala",
      "url": "https://cdn.example.com/receipts/1042.pdf",
      "issued_at": "2026-11-30T09:02:50Z",
      "kind": "payment"
    }
  ]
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

HTML: https://docs.ghala.io/docs/reference/commerce/create-order
