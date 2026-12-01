# Voice

Your SemaCall calls in the Ghala inbox, beside each caller's SMS and WhatsApp, with their recordings.

## What you can do

- Read every call your SemaCall workspace takes or makes, on the caller's conversation in your inbox.
- Open a call's recording.

SemaCall makes, runs and bills the calls. Ghala records each one on the caller's contact and counts the minutes; nothing is charged to your Ghala wallet.

## Before you start

An owner or admin connects SemaCall in the dashboard, with a key made in SemaCall by an owner, admin or supervisor there. Ghala keeps the key sealed. If SemaCall stops accepting it, calls keep arriving but recordings cannot be opened, and your owners are emailed once to paste a new key.

## Receive

Each call leaves up to four messages on the conversation with the caller's number, on the `voice` channel:

| SemaCall event | Message |
|---|---|
| `call.started` | Incoming call, or Outgoing call |
| `call.ended` | the outcome, the length and who took it |
| `call.recording.ready` | a link to the recording |
| `call.transcript.ready` | the summary and the transcript |

List the conversations with calls:

```bash
curl "https://v3.ghala.io/v1/conversations?channel=voice" \
  -H "Authorization: Bearer $GHALA_KEY"
```

A call SemaCall redacted names nobody, so it is counted but not recorded.

## Recordings

The recording message's `media_url` is the call's recording link:

- `GET /v1/channels/voice/calls/{call}/recording`: [Get voice recording](../api/voice/get-voice-recording.md)

It answers `302` to a fresh link from SemaCall, good for 24 hours. Ghala never stores the recording or the link.

## When it fails

| Status | `code` | When |
|---|---|---|
| `404` | `voice_no_recording` | SemaCall has no recording for the call |
| `409` | `voice_account_disconnected` | SemaCall is not connected |

## All endpoints

- `GET /v1/channels/voice/calls/{call}/recording`: [Get voice recording](../api/voice/get-voice-recording.md)

Source: https://docs.ghala.io/docs/channels/voice
