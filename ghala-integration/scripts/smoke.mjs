// Sends one SMS with a test key to 255700000001, the sandbox number that is always delivered, then
// reads its status until the sandbox reports it. Needs Node 18+, and a key with messages:send and messages:read.
// Usage: GHALA_KEY=ghala_test_... node smoke.mjs <sender ID>
const key = process.env.GHALA_KEY ?? ""
const base = process.env.GHALA_API_URL ?? "https://v3.ghala.io"
const from = process.argv[2]

if (!key.startsWith("ghala_test_")) {
  console.error("Set GHALA_KEY to a test key (ghala_test_...). This script never sends with a live key.")
  process.exit(1)
}
if (!from) {
  console.error("Usage: node smoke.mjs <sender ID>. GET /v1/sender-ids lists the ones your workspace may use.")
  process.exit(1)
}

const headers = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }
const res = await fetch(`${base}/v1/messages`, {
  method: "POST",
  headers: { ...headers, "Idempotency-Key": `smoke-${Date.now()}` },
  body: JSON.stringify({ channel: "sms", from, to: ["255700000001"], type: "text", text: "Ghala smoke test" }),
})
const sent = await res.json()
if (res.status !== 201) {
  console.error(`send: ${res.status} ${sent.code}: ${sent.message} (request ${res.headers.get("x-request-id")})`)
  process.exit(1)
}

const id = sent.messages[0].id
for (let second = 0; second < 15; second++) {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  const message = await (await fetch(`${base}/v1/messages/${id}`, { headers })).json()
  if (!["queued", "sent"].includes(message.status)) {
    console.log(`${id}: ${message.status}`)
    process.exit(message.status === "delivered" ? 0 : 1)
  }
}
console.error(`${id}: still not delivered after 15 seconds`)
process.exit(1)
