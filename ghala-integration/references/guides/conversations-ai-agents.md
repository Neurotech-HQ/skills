# AI agents

See how Ghala's AI answers your customers' chats, and step in on a conversation when a person should.

## What you can do

- Read which AI uses answer your chats, with the notes and tone your team gave them.
- Read how long a person's reply keeps the AI quiet.
- Take a conversation over from the AI, and hand it back.

Turning a use on or off, its notes and tone, and the takeover window are set by owners and admins in the dashboard. No API key can change them.

## See what the AI does

A key with `ai:read`:

```bash
curl https://v3.ghala.io/v1/ai/uses \
  -H "Authorization: Bearer $GHALA_KEY"
```

- `GET /v1/ai/uses`: [List AI uses](../api/ai/list-aiuses.md)

Each use says whether it is on, with its `owner_notes` (facts for the AI, placed below the platform's rules; they never change a rule) and its `tone`.

## When a person steps in

A reply from a person keeps the AI quiet for the takeover window, and each reply starts it again. The customer can type `BOT` to hand back.

- `GET /v1/ai/takeover`: [Get AI takeover](../api/ai/get-aitakeover.md)

To take a single conversation over, or hand it back to the AI, see [Inbox and replies](conversations-inbox.md#take-over-from-the-bot).

## All endpoints

- `GET /v1/ai/uses`: [List AI uses](../api/ai/list-aiuses.md)
- `GET /v1/ai/takeover`: [Get AI takeover](../api/ai/get-aitakeover.md)

Source: https://docs.ghala.io/docs/conversations/ai-agents
