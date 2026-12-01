# List stock movements

`GET https://v3.ghala.io/v1/commerce/shop/products/{product}/stock-movements`

A product's stock history.

Newest first.

Needs a key with `products:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/commerce/shop/products/e8c13b5a-9f02-4d6e-8a71-3b5d0c9f4e27/stock-movements' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `product` | path | yes | string (uuid) | A product id. Anything that is not one is `404 resource_missing`. Example: `e8c13b5a-9f02-4d6e-8a71-3b5d0c9f4e27` |
| `direction` | query | no | string | Example: `IN` |
| `period` | query | no | string | Example: `today` |
| `from` | query | no | string (date) | The first day, in East Africa Time. |
| `to` | query | no | string (date) | The last day, in East Africa Time. |
| `start_date` | query | no | string | Use `from`. An instant; one with no zone is UTC. |
| `end_date` | query | no | string | Use `to`. An instant; one with no zone is UTC. |
| `limit` | query | no | integer | Example: `25` |
| `cursor` | query | no | string | The `next_cursor` of the previous page. Opaque; one that does not decode is `400 invalid_cursor`. |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Responses

### 200: The stock movement page.

```json
{
  "items": [
    {
      "id": "4c8e2a61-9d3f-4b57-a1e0-6f2b9c7d3e18",
      "direction": "IN",
      "quantity": 50,
      "variant_id": null,
      "order_id": null,
      "recorded_by_user_id": "6b1e4d27-9c3a-4f85-b2d6-0e7a1c9f5b43",
      "recorded_by_name": "Neema Mushi",
      "note": "Delivery from the supplier",
      "created_at": "2026-11-29T07:30:00Z"
    }
  ],
  "next_cursor": "eyJpZCI6IjNmOGMyYTEwIn0",
  "has_more": true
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

HTML: https://docs.ghala.io/docs/reference/commerce/list-stock-movements
