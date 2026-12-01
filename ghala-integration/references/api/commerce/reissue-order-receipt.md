# Reissue order receipt

`POST https://v3.ghala.io/v1/commerce/shop/orders/{order}/receipt`

Issue a paid order's receipt again.

A new receipt, kept on the order (its last three), sent to the order's phone as the approved `order_receipt` template. The caller also needs `messages:send` for the send. The same `Idempotency-Key` returns the same receipt; 5 a minute per order.

Needs a key with `orders:write`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/commerce/shop/orders/a47d0e29-3c61-4f8b-9d52-e06b8f1c3a94/receipt' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Idempotency-Key: {Idempotency-Key}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `order` | path | yes | string (uuid) | Example: `a47d0e29-3c61-4f8b-9d52-e06b8f1c3a94` |
| `Idempotency-Key` | header | no | string | Visible ASCII; a repeat sends nothing again. |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Responses

### 200: The receipt.

```json
{
  "provider": "ghala",
  "url": "https://cdn.example.com/receipts/1042.pdf",
  "issued_at": "2026-11-30T09:02:50Z",
  "kind": "payment"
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

### 502: `provider_rejected` when Snippe refused, `provider_unavailable` when it did not answer, `payment_connect_failed` for a connection.

```json
{
  "code": "provider_unavailable",
  "message": "The provider is not answering. Try again in a minute.",
  "error": {
    "type": "upstream",
    "code": "provider_unavailable",
    "reason": "The provider is not answering. Try again in a minute.",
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

HTML: https://docs.ghala.io/docs/reference/commerce/reissue-order-receipt
