# Shop and catalogue

Open a shop on WhatsApp, list your products and keep their stock.

A shop sells on a WhatsApp number. Your integration manages its catalogue, stock and orders through the API, and your customers buy in the chat.

## Which shop

- `/v1/commerce/shop` is your workspace's own shop: its one shop with no number, or its only shop.
- `/v1/commerce/credentials/{phone_number_id}/shop` is the shop on one of your connected WhatsApp numbers. Every path below works under it too.

When each number has its own shop, `/v1/commerce/shop` answers `404 no_shop` with "Open the shop on its number". The number's `phone_number_id` is in `GET /v1/channels/whatsapp/numbers` (a live key with `numbers:read`) and on each of its conversations. An id that is not one of your numbers also answers `no_shop`.

Prices are in the shop's currency, as written: `"price": 3500` is TZS 3,500, and it comes back as `"3500.00"`. They are not in minor units.

The catalogue is your workspace's, shared by its shops.

## Keys

| Scope | Allows |
|---|---|
| `products:read` | read the shop, products, variants and stock |
| `products:write` | create and change them, add images and files, move stock |
| `orders:read` | read orders and sales |
| `orders:write` | take orders and move them along their statuses |

A test key only reads.

## Open the shop

```bash
curl https://v3.ghala.io/v1/commerce/shop \
  -H "Authorization: Bearer $GHALA_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "Pwani Foods", "currency": "TZS"}'
```

- `POST /v1/commerce/shop`: [Create shop](../api/commerce/create-shop.md)

Every field is optional. `currency` is `TZS`, `KES`, `UGX` or `USD`. Until there is a shop, reading it answers `404 no_shop`.

## Add a product

```bash
curl https://v3.ghala.io/v1/commerce/shop/products \
  -H "Authorization: Bearer $GHALA_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "Mango juice 1L", "price": 3500, "stock": 120}'
```

- `POST /v1/commerce/shop/products`: [Create product](../api/commerce/create-product.md)

- `name` is required.
- A product has a base `price` or `variants`, never both. Adding the first variant turns a priced product into a variant one, and a product keeps at least one variant.
- Prices are whole numbers up to 100,000,000, and come back as strings such as `"3500.00"`. Stock goes up to 1,000,000.
- `unit` is how it is sold. Only `KG` and `LITER` take a fractional quantity, in steps of 0.25.
- A `DIGITAL` product is one priced file, with no variants and no stock.
- Up to 7 `tags`, lowercased, 15 characters each.
- Deleting a product or variant that has sold archives or deactivates it instead.

Images are uploaded as a multipart `file`, JPEG or PNG, up to 10 MB and 10 per product.

## List products

- `GET /v1/commerce/shop/products`: [List products](../api/commerce/list-products.md)

Newest first, as `{"items": [...], "next_cursor": "...", "has_more": true}`. `limit` is 1 to 100, 25 when you leave it out. Archived products show only with `status=ARCHIVED`.

## Keep stock right

Every stock change, by an order, by hand or by editing the number, is a stock movement. To record one by hand:

- `POST /v1/commerce/shop/products/{product}/stock-movements`: [Record stock movement](../api/commerce/record-stock-movement.md)

Send `direction`, `quantity` and, for a variant, `variant_id`. Taking stock out by hand needs a `note`.

## When it fails

| Status | `code` | When |
|---|---|---|
| `400` | `bad_request` | a catalogue rule is broken, such as a price on a product with variants |
| `400` | `unsupported_currency` | a currency other than TZS, KES, UGX or USD |
| `400` | `too_many_images` | the product already has 10 images |
| `404` | `no_shop` | there is no shop yet |
| `409` | `shop_exists` | the workspace or number already has a shop |
| `409` | `last_variant` | a product keeps at least one variant |
| `422` | `stock_insufficient` | not enough stock to take out or to sell |
| `422` | `stock_note_required` | taking stock out by hand needs a `note` |

## All endpoints

- `GET /v1/commerce/shop`: [Get shop](../api/commerce/get-shop.md)
- `POST /v1/commerce/shop`: [Create shop](../api/commerce/create-shop.md)
- `PATCH /v1/commerce/shop`: [Update shop](../api/commerce/update-shop.md)
- `GET /v1/commerce/shop/products`: [List products](../api/commerce/list-products.md)
- `POST /v1/commerce/shop/products`: [Create product](../api/commerce/create-product.md)
- `GET /v1/commerce/shop/products/top-selling`: [List top selling](../api/commerce/list-top-selling.md)
- `GET /v1/commerce/shop/analytics`: [Get shop analytics](../api/commerce/get-shop-analytics.md)
- `GET /v1/commerce/shop/products/{product}`: [Get product](../api/commerce/get-product.md)
- `PATCH /v1/commerce/shop/products/{product}`: [Update product](../api/commerce/update-product.md)
- `DELETE /v1/commerce/shop/products/{product}`: [Delete product](../api/commerce/delete-product.md)
- `POST /v1/commerce/shop/products/{product}/images`: [Add product image](../api/commerce/add-product-image.md)
- `DELETE /v1/commerce/shop/products/{product}/images`: [Remove product image](../api/commerce/remove-product-image.md)
- `POST /v1/commerce/shop/products/{product}/asset`: [Add product asset](../api/commerce/add-product-asset.md)
- `POST /v1/commerce/shop/products/{product}/variants`: [Add variant](../api/commerce/add-variant.md)
- `PATCH /v1/commerce/shop/products/{product}/variants/{variant}`: [Update variant](../api/commerce/update-variant.md)
- `DELETE /v1/commerce/shop/products/{product}/variants/{variant}`: [Delete variant](../api/commerce/delete-variant.md)
- `GET /v1/commerce/shop/products/{product}/stock-movements`: [List stock movements](../api/commerce/list-stock-movements.md)
- `POST /v1/commerce/shop/products/{product}/stock-movements`: [Record stock movement](../api/commerce/record-stock-movement.md)
- `GET /v1/commerce/shop/products/{product}/metrics`: [Get product metrics](../api/commerce/get-product-metrics.md)
- `GET /v1/commerce/shop/orders`: [List orders](../api/commerce/list-orders.md)
- `POST /v1/commerce/shop/orders`: [Create order](../api/commerce/create-order.md)
- `GET /v1/commerce/shop/orders/{order}`: [Get order](../api/commerce/get-order.md)
- `PATCH /v1/commerce/shop/orders/{order}`: [Update order](../api/commerce/update-order.md)
- `POST /v1/commerce/shop/orders/{order}/pay`: [Pay order](../api/commerce/pay-order.md)
- `POST /v1/commerce/shop/orders/{order}/redeliver`: [Redeliver order](../api/commerce/redeliver-order.md)
- `GET /v1/commerce/shop/orders/{order}/receipt`: [Get order receipt](../api/commerce/get-order-receipt.md)
- `POST /v1/commerce/shop/orders/{order}/receipt`: [Reissue order receipt](../api/commerce/reissue-order-receipt.md)

Source: https://docs.ghala.io/docs/commerce/shop-and-catalogue
