# Endpoints

Every endpoint a Ghala API key can call, by area. Each page has the request, its fields and every answer.

## Reference

- `GET /v1/openapi.yaml`: [Get OpenAPI](api/reference/get-open-api.md)
- `GET /v1/public/pricing`: [Get pricing](api/reference/get-pricing.md)
- `GET /v1/blocks`: [List blocks](api/reference/list-blocks.md)

## Messages

- `GET /v1/overview`: [Get overview](api/messages/get-overview.md)
- `GET /v1/analytics`: [Get analytics](api/messages/get-analytics.md)
- `GET /v1/usage`: [Get usage](api/messages/get-usage.md)
- `GET /v1/usage/cycle`: [Get usage cycle](api/messages/get-usage-cycle.md)
- `GET /v1/messages`: [List messages](api/messages/list-messages.md)
- `POST /v1/messages`: [Send message](api/messages/send-message.md)
- `GET /v1/messages/templates`: [List message templates](api/messages/list-message-templates.md)
- `GET /v1/messages/{id}`: [Get message](api/messages/get-message.md)

## Contacts

- `GET /v1/contacts`: [List contacts](api/contacts/list-contacts.md)
- `POST /v1/contacts`: [Create or update contact](api/contacts/upsert-contact.md)
- `POST /v1/contacts/import`: [Import contacts](api/contacts/import-contacts.md)
- `GET /v1/contacts/labels`: [List contact labels](api/contacts/list-contact-labels.md)
- `GET /v1/contacts/{id}`: [Get contact](api/contacts/get-contact.md)
- `PUT /v1/contacts/{id}`: [Replace contact](api/contacts/replace-contact.md)
- `DELETE /v1/contacts/{id}`: [Delete contact](api/contacts/delete-contact.md)

## Channels

- `GET /v1/channels`: [List channels](api/channels/list-channels.md)
- `GET /v1/channels/{channel}`: [Get channel](api/channels/get-channel.md)

## Groups

- `GET /v1/groups`: [List groups](api/groups/list-groups.md)
- `POST /v1/groups`: [Create group](api/groups/create-group.md)
- `GET /v1/groups/{id}`: [Get group](api/groups/get-group.md)
- `DELETE /v1/groups/{id}`: [Delete group](api/groups/delete-group.md)
- `POST /v1/groups/{id}/members`: [Add group members](api/groups/add-group-members.md)
- `DELETE /v1/groups/{id}/members/{contactID}`: [Remove group member](api/groups/remove-group-member.md)

## Suppressions

- `GET /v1/suppressions`: [List suppressions](api/suppressions/list-suppressions.md)
- `POST /v1/suppressions`: [Suppress number](api/suppressions/suppress-number.md)
- `DELETE /v1/suppressions`: [Unsuppress number](api/suppressions/unsuppress-number.md)

## Campaigns

- `GET /v1/campaigns`: [List campaigns](api/campaigns/list-campaigns.md)
- `POST /v1/campaigns`: [Create campaign](api/campaigns/create-campaign.md)
- `GET /v1/campaigns/summary`: [Get campaign summary](api/campaigns/get-campaign-summary.md)
- `GET /v1/campaigns/{id}`: [Get campaign](api/campaigns/get-campaign.md)
- `PATCH /v1/campaigns/{id}`: [Update campaign](api/campaigns/update-campaign.md)
- `GET /v1/campaigns/{id}/steps`: [List campaign steps](api/campaigns/list-campaign-steps.md)
- `PUT /v1/campaigns/{id}/steps`: [Replace campaign steps](api/campaigns/replace-campaign-steps.md)
- `POST /v1/campaigns/{id}/audiences`: [Attach campaign audiences](api/campaigns/attach-campaign-audiences.md)
- `DELETE /v1/campaigns/{id}/audiences/{groupID}`: [Detach campaign audience](api/campaigns/detach-campaign-audience.md)
- `POST /v1/campaigns/{id}/validate`: [Validate campaign](api/campaigns/validate-campaign.md)
- `GET /v1/campaigns/{id}/runs`: [List campaign runs](api/campaigns/list-campaign-runs.md)
- `POST /v1/campaigns/{id}/runs`: [Schedule campaign run](api/campaigns/schedule-campaign-run.md)
- `GET /v1/campaigns/{id}/stats`: [Get campaign stats](api/campaigns/get-campaign-stats.md)
- `POST /v1/campaigns/{id}/launch`: [Launch campaign](api/campaigns/launch-campaign.md)
- `POST /v1/campaigns/{id}/resume`: [Resume campaign](api/campaigns/resume-campaign.md)
- `POST /v1/campaigns/{id}/runs/{runID}/retry`: [Retry campaign run](api/campaigns/retry-campaign-run.md)
- `POST /v1/campaigns/{id}/pause`: [Pause campaign](api/campaigns/pause-campaign.md)
- `POST /v1/campaigns/{id}/cancel`: [Cancel campaign](api/campaigns/cancel-campaign.md)

## Sender IDs

- `GET /v1/sender-ids`: [List sender IDs](api/sender-ids/list-sender-ids.md)
- `GET /v1/sender-ids/{id}`: [Get sender ID](api/sender-ids/get-sender-id.md)

## WhatsApp

- `GET /v1/channels/whatsapp/numbers`: [List WhatsApp numbers](api/whatsapp/list-whatsapp-numbers.md)
- `GET /v1/channels/whatsapp/numbers/{number}`: [Get WhatsApp number](api/whatsapp/get-whatsapp-number.md)
- `GET /v1/channels/whatsapp/numbers/{number}/health`: [Get WhatsApp number health](api/whatsapp/get-whatsapp-number-health.md)
- `GET /v1/channels/whatsapp/numbers/{number}/templates`: [List WhatsApp templates](api/whatsapp/list-whatsapp-templates.md)
- `GET /v1/channels/whatsapp/numbers/{number}/templates/{template}`: [Get WhatsApp template](api/whatsapp/get-whatsapp-template.md)
- `GET /v1/channels/whatsapp/numbers/{number}/bot`: [Get WhatsApp bot](api/whatsapp/get-whatsapp-bot.md)

## Conversations

- `GET /v1/conversations`: [List conversations](api/conversations/list-conversations.md)
- `GET /v1/conversations/{conversation}`: [Get conversation](api/conversations/get-conversation.md)
- `GET /v1/conversations/{conversation}/messages`: [List conversation messages](api/conversations/list-conversation-messages.md)
- `POST /v1/conversations/{conversation}/messages`: [Reply in conversation](api/conversations/reply-in-conversation.md)
- `POST /v1/conversations/{conversation}/read`: [Read conversation](api/conversations/read-conversation.md)
- `GET /v1/conversations/{conversation}/takeover-status`: [Get takeover](api/conversations/get-takeover.md)
- `POST /v1/conversations/{conversation}/takeover`: [Take over conversation](api/conversations/take-over-conversation.md)
- `POST /v1/conversations/{conversation}/resume`: [Resume conversation](api/conversations/resume-conversation.md)
- `GET /v1/conversations/events`: [Stream events](api/conversations/stream-events.md)

## AI

- `GET /v1/ai/uses`: [List AI uses](api/ai/list-aiuses.md)
- `GET /v1/ai/takeover`: [Get AI takeover](api/ai/get-aitakeover.md)

## OTP

- `POST /v1/otp`: [Send OTP](api/otp/send-otp.md)
- `POST /v1/otp/resend`: [Resend OTP](api/otp/resend-otp.md)
- `POST /v1/otp/verify`: [Verify OTP](api/otp/verify-otp.md)

## Voice

- `GET /v1/channels/voice/calls/{call}/recording`: [Get voice recording](api/voice/get-voice-recording.md)

## Wallet

- `GET /v1/wallet`: [Get wallet](api/wallet/get-wallet.md)
- `GET /v1/wallet/ledger`: [List ledger](api/wallet/list-ledger.md)

## Commerce

- `GET /v1/commerce/shop`: [Get shop](api/commerce/get-shop.md)
- `POST /v1/commerce/shop`: [Create shop](api/commerce/create-shop.md)
- `PATCH /v1/commerce/shop`: [Update shop](api/commerce/update-shop.md)
- `GET /v1/commerce/shop/products`: [List products](api/commerce/list-products.md)
- `POST /v1/commerce/shop/products`: [Create product](api/commerce/create-product.md)
- `GET /v1/commerce/shop/products/top-selling`: [List top selling](api/commerce/list-top-selling.md)
- `GET /v1/commerce/shop/analytics`: [Get shop analytics](api/commerce/get-shop-analytics.md)
- `GET /v1/commerce/shop/products/{product}`: [Get product](api/commerce/get-product.md)
- `PATCH /v1/commerce/shop/products/{product}`: [Update product](api/commerce/update-product.md)
- `DELETE /v1/commerce/shop/products/{product}`: [Delete product](api/commerce/delete-product.md)
- `POST /v1/commerce/shop/products/{product}/images`: [Add product image](api/commerce/add-product-image.md)
- `DELETE /v1/commerce/shop/products/{product}/images`: [Remove product image](api/commerce/remove-product-image.md)
- `POST /v1/commerce/shop/products/{product}/asset`: [Add product asset](api/commerce/add-product-asset.md)
- `POST /v1/commerce/shop/products/{product}/variants`: [Add variant](api/commerce/add-variant.md)
- `PATCH /v1/commerce/shop/products/{product}/variants/{variant}`: [Update variant](api/commerce/update-variant.md)
- `DELETE /v1/commerce/shop/products/{product}/variants/{variant}`: [Delete variant](api/commerce/delete-variant.md)
- `GET /v1/commerce/shop/products/{product}/stock-movements`: [List stock movements](api/commerce/list-stock-movements.md)
- `POST /v1/commerce/shop/products/{product}/stock-movements`: [Record stock movement](api/commerce/record-stock-movement.md)
- `GET /v1/commerce/shop/products/{product}/metrics`: [Get product metrics](api/commerce/get-product-metrics.md)
- `GET /v1/commerce/shop/orders`: [List orders](api/commerce/list-orders.md)
- `POST /v1/commerce/shop/orders`: [Create order](api/commerce/create-order.md)
- `GET /v1/commerce/shop/orders/{order}`: [Get order](api/commerce/get-order.md)
- `PATCH /v1/commerce/shop/orders/{order}`: [Update order](api/commerce/update-order.md)
- `POST /v1/commerce/shop/orders/{order}/pay`: [Pay order](api/commerce/pay-order.md)
- `POST /v1/commerce/shop/orders/{order}/redeliver`: [Redeliver order](api/commerce/redeliver-order.md)
- `GET /v1/commerce/shop/orders/{order}/receipt`: [Get order receipt](api/commerce/get-order-receipt.md)
- `POST /v1/commerce/shop/orders/{order}/receipt`: [Reissue order receipt](api/commerce/reissue-order-receipt.md)
