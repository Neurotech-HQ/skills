# Get pricing

`GET https://v3.ghala.io/v1/public/pricing`

The public price list.

The plans anyone may choose, and each service's price per unit, live or coming soon. Prices are minor units (TZS 20 is 2000).

No key needed.

## Request

```bash
curl -X GET 'https://v3.ghala.io/v1/public/pricing'
```

## Responses

### 200: The plans and the service prices.

```json
{
  "plans": [
    {
      "id": "free",
      "name": "Free",
      "description": "Try every channel with 1,000 messages a month.",
      "price_minor": 0,
      "yearly_price_minor": 0,
      "currency": "TZS",
      "public": true,
      "active": true,
      "sort_order": 1,
      "entitlements": {}
    }
  ],
  "prices": [
    {
      "service": "whatsapp/service",
      "unit": "message",
      "price_minor": 1500,
      "currency": "TZS",
      "free_monthly": 1000,
      "inbound_free": true,
      "charge_on_delivery": false,
      "status": "active",
      "name": "WhatsApp replies",
      "line": "1,000 free each month; messages customers send are always free"
    }
  ]
}
```

HTML: https://docs.ghala.io/docs/reference/reference/get-pricing
