# Create product

`POST https://v3.ghala.io/v1/commerce/shop/products`

Add a product.

Needs a key with `products:write`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/commerce/shop/products' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "name": "Basmati rice 5 kg",
  "description": "Long grain rice, 5 kg bag.",
  "price": 28000,
  "stock": 120,
  "unit": "PIECE",
  "status": "ACTIVE",
  "product_type": "PHYSICAL",
  "category": "FOOD",
  "images": [
    "https://cdn.example.com/rice-5kg.jpg"
  ],
  "tags": [
    "rice",
    "staples"
  ]
}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Request body

`application/json`, required.

### Example: A product

```json
{
  "name": "Basmati rice 5 kg",
  "description": "Long grain rice, 5 kg bag.",
  "price": 28000,
  "stock": 120,
  "unit": "PIECE",
  "status": "ACTIVE",
  "product_type": "PHYSICAL",
  "category": "FOOD",
  "images": [
    "https://cdn.example.com/rice-5kg.jpg"
  ],
  "tags": [
    "rice",
    "staples"
  ]
}
```

### Example: With variants

```json
{
  "name": "Sunflower oil",
  "price": 9500,
  "unit": "LITER",
  "status": "ACTIVE",
  "product_type": "PHYSICAL",
  "category": "FOOD",
  "variants": [
    {
      "label": "1 litre",
      "price": 9500,
      "stock": 80
    },
    {
      "label": "5 litres",
      "price": 42000,
      "stock": 25
    }
  ]
}
```

### Example: A digital product

```json
{
  "name": "Swahili recipe book",
  "price": 15000,
  "status": "ACTIVE",
  "product_type": "DIGITAL",
  "category": "OTHER",
  "digital_asset_url": "https://cdn.example.com/recipes.pdf",
  "digital_asset_filename": "recipes.pdf"
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `description` | string | no |  |
| `price` | one of several | no | A whole number up to 100000000, as a number or a string. |
| `stock` | one of several | no | Up to 1000000; null leaves stock untracked. |
| `unit` | string | no |  |
| `status` | string | no |  |
| `product_type` | string | no |  |
| `category` | string | no |  |
| `digital_asset_url` | string | no | A public `https://` link a buyer can open. |
| `digital_asset_filename` | string | no |  |
| `images` | string[] | no |  |
| `tags` | string[] | no |  |
| `variants` | object[] | no |  |

## Responses

### 201: The product.

```json
{
  "id": "e8c13b5a-9f02-4d6e-8a71-3b5d0c9f4e27",
  "name": "Basmati rice 5 kg",
  "description": "Long grain rice, 5 kg bag.",
  "price": "28000.00",
  "stock": 120,
  "unit": "PIECE",
  "status": "DRAFT",
  "is_active": true,
  "product_type": "PHYSICAL",
  "category": "FOOD",
  "images": [
    "https://cdn.example.com/rice-5kg.jpg"
  ],
  "tags": [
    "rice",
    "staples"
  ],
  "digital_asset_url": null,
  "digital_asset_filename": null,
  "variants": [
    {
      "id": "1f6e9d38-7b2c-4a05-b9e4-c83a1d07f652",
      "label": "5 litres",
      "price": "1500.00",
      "stock": 120,
      "is_active": true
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

HTML: https://docs.ghala.io/docs/reference/commerce/create-product
