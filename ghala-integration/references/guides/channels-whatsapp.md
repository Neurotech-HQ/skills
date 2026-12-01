# WhatsApp

Send approved templates, receive your customers' messages, and answer them in your inbox.

## What you can do

- Send an approved template to any WhatsApp user, from Ghala's number, with nothing to connect.
- Receive the messages customers send your own number, in your inbox and as `message.received` events.
- Answer them in the same thread, within WhatsApp's 24 hour window.
- Read your numbers, their templates and their bot settings.

WhatsApp allows free text only within 24 hours of the customer last writing to you. Anything else, an alert or a code, goes as a template WhatsApp has approved.

## Before you start

- **To send a template**, nothing. A send with your key goes from Ghala's platform number, with a template Ghala offers.
- **To receive and answer**, connect your own number. An owner or admin does it in the dashboard with WhatsApp's signup.

## Send

A send names a template from your list. Each has a `display_name` to show and a `name` to send:

```bash
curl https://v3.ghala.io/v1/messages/templates \
  -H "Authorization: Bearer $GHALA_KEY"
```

Then send it, with your `name` where this example has `order_shipped`:

```bash
curl https://v3.ghala.io/v1/messages \
  -H "Authorization: Bearer $GHALA_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: order-1042-shipped" \
  -d '{"channel": "whatsapp", "to": ["0700000004"], "type": "template", "template": {"name": "order_shipped", "params": ["1042"]}}'
```

- `POST /v1/messages`: [Send message](../api/messages/send-message.md)

- `template.name` must be on your list; any other is `400 invalid_value` on `content.template.name`.
- `template.params` fill the template's placeholders in the order it declares them.
- There is no `from`: the platform's number sends it. `template.language` is ignored; the language is the template's own.
- A WhatsApp message has no parts. It is charged as one message at your workspace's WhatsApp rate.

A template for Ghala's number is written in Ghala and approved by WhatsApp, and Ghala adds it to your list. To send a message no template covers, ask us.

## Receive

A message a customer sends your number lands in your [inbox](conversations-inbox.md), and your [webhook](delivery-webhooks.md) endpoints receive `message.received`:

```json
{
  "event": "message.received",
  "occurred_at": "2026-08-06T09:14:22.104Z",
  "data": { "id": "...", "status": "received", "channel": "whatsapp", "from": "255700000009", "to": "255711000000", "body": "Habari", "test": false }
}
```

`from` is the customer, `to` is your number. A file the customer sends is kept and served at a signed link the message holds. Answer in the same thread with [Inbox and replies](conversations-inbox.md#answer-the-customer).

## Statuses

WhatsApp reports `read`, so a message goes `sent`, `delivered`, then `read`. See [Message statuses](delivery-message-statuses.md).

## Test mode

A test key's template send is checked like a live one, then goes to the sandbox: free, and nothing reaches a phone. `255700000004` is delivered and then read. Your numbers are live data, so a test key cannot read them. See [Test mode](get-started-test-mode.md).

## When it fails

| Status | `code` | When |
|---|---|---|
| `400` | `invalid_value` | a template name that is not on your list |
| `400` | `not_configured` | WhatsApp sends are not turned on for your workspace |
| `403` | `forbidden` | a test key reading your numbers |
| `403` | `number_suspended` | Ghala suspended the number; contact support |
| `409` | `outside_messaging_window` | free text to a customer who last wrote more than 24 hours ago; send a template |

## All endpoints

- `GET /v1/channels/whatsapp/numbers`: [List WhatsApp numbers](../api/whatsapp/list-whatsapp-numbers.md)
- `GET /v1/channels/whatsapp/numbers/{number}`: [Get WhatsApp number](../api/whatsapp/get-whatsapp-number.md)
- `GET /v1/channels/whatsapp/numbers/{number}/health`: [Get WhatsApp number health](../api/whatsapp/get-whatsapp-number-health.md)
- `GET /v1/channels/whatsapp/numbers/{number}/templates`: [List WhatsApp templates](../api/whatsapp/list-whatsapp-templates.md)
- `GET /v1/channels/whatsapp/numbers/{number}/templates/{template}`: [Get WhatsApp template](../api/whatsapp/get-whatsapp-template.md)
- `GET /v1/channels/whatsapp/numbers/{number}/bot`: [Get WhatsApp bot](../api/whatsapp/get-whatsapp-bot.md)

Source: https://docs.ghala.io/docs/channels/whatsapp
