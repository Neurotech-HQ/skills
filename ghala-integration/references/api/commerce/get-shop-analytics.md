# Get shop analytics

`GET https://v3.ghala.io/v1/commerce/shop/analytics`

The shop's sales over a window.

Orders placed by created_at and paid by paid_at, in the shop's currency, beside the window before.

Needs a key with `orders:read`.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/commerce/shop/analytics' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `period` | query | no | string | Example: `today` |
| `from` | query | no | string (date) | The first day, in East Africa Time. |
| `to` | query | no | string (date) | The last day, in East Africa Time. |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Responses

### 200: The figures.

```json
{
  "currency": "TZS",
  "period": "last_30_days",
  "start": "2026-10-31T21:00:00Z",
  "end": "2026-11-30T21:00:00Z",
  "totals": {
    "orders": 186,
    "paid_orders": 171,
    "customers": 142,
    "revenue": "1500.00",
    "gmv": "5208000.00",
    "average_order": "28000.00"
  },
  "previous": {
    "orders": 186,
    "paid_orders": 171,
    "customers": 142,
    "revenue": "1500.00",
    "gmv": "5208000.00",
    "average_order": "28000.00"
  },
  "deltas": {
    "orders_pct": 8.2,
    "paid_orders_pct": 10.4,
    "revenue_pct": 12.9,
    "average_order_pct": 2.3
  },
  "granularity": "day",
  "series": [
    {
      "bucket": "2026-11-30",
      "orders": 9,
      "paid_orders": 8,
      "revenue": "224000.00",
      "gmv": "252000.00"
    }
  ],
  "breakdowns": {
    "orders_by_status": {
      "PENDING": 3,
      "CONFIRMED": 5,
      "FULFILLED": 41,
      "CANCELLED": 2
    },
    "payments_by_status": {
      "UNPAID": 4,
      "PENDING": 1,
      "PAID": 44,
      "REFUNDED": 2
    },
    "top_products": [
      {
        "product_id": "e8c13b5a-9f02-4d6e-8a71-3b5d0c9f4e27",
        "name": "Basmati rice 5 kg",
        "image": "https://cdn.example.com/rice-5kg.jpg",
        "status": "DRAFT",
        "stock": 120,
        "total_quantity": 58,
        "total_amount": "1500.00"
      }
    ]
  }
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

HTML: https://docs.ghala.io/docs/reference/commerce/get-shop-analytics
