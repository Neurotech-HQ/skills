# Pay order

`POST https://v3.ghala.io/v1/commerce/shop/orders/{order}/pay`

Start a payment for an order.

A Snippe payment link for the order's total, on the merchant's own connected account. A second call reuses the open link for 30 minutes. A test key is `403 forbidden`.

Needs a key with `payments:write`.

## Request

```bash
curl -X POST 'https://v3.ghala.io/v1/commerce/shop/orders/a47d0e29-3c61-4f8b-9d52-e06b8f1c3a94/pay' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
  "method": "LINK"
}'
```

## Parameters

| Name | In | Required | Type | Description |
|---|---|---|---|---|
| `Authorization` | header | yes | string | Your API key, as `Bearer <key>`. `X-API-Key: <key>` works too. Example: `Bearer YOUR_API_KEY` |
| `order` | path | yes | string (uuid) | Example: `a47d0e29-3c61-4f8b-9d52-e06b8f1c3a94` |
| `X-Request-Id` | header | no | string | Your id for this request; it becomes the `request_id` of any error. Without it the server makes one. |

## Request body

`application/json`, optional.

### Example: A payment link

```json
{
  "method": "LINK"
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `method` | string | no |  |

## Responses

### 200: The payment.

```json
{
  "id": "e5c9a3f1-2d7b-4e84-9b60-1a8f4c7d2e93",
  "order_id": "a47d0e29-3c61-4f8b-9d52-e06b8f1c3a94",
  "method": "LINK",
  "status": "pending",
  "pay_url": "https://snippe.me/p/ses_7Hq2Lx9mKd4R",
  "amount": "1500.00",
  "currency": "TZS"
}
```

### 400: `unknown_field` for a property other than `method`; `bad_request` when the order cannot be paid (cancelled, already paid, or a total with cents), the link could not be made, or the Snippe connection needs renewing.

```json
{
  "code": "bad_request",
  "message": "This cannot be done. Check the details and try again.",
  "error": {
    "type": "invalid",
    "code": "bad_request",
    "reason": "This cannot be done. Check the details and try again.",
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

### 409: `payments_not_connected` with no Snippe account; `payment_in_progress` while the order's payment is still being made (retry shortly); `invalid_state` when a newer payment replaced this one or the account changed meanwhile.

```json
{
  "code": "payments_not_connected",
  "message": "No payment account is connected. Connect one before taking payments.",
  "error": {
    "type": "conflict",
    "code": "payments_not_connected",
    "reason": "No payment account is connected. Connect one before taking payments.",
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

### 503: `unavailable`: the Snippe connection is being renewed; retry shortly.

```json
{
  "code": "unavailable",
  "message": "The service is busy right now. Try again in a minute.",
  "error": {
    "type": "internal",
    "code": "unavailable",
    "reason": "The service is busy right now. Try again in a minute.",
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

HTML: https://docs.ghala.io/docs/reference/commerce/pay-order
