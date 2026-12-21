# Contact and subscription activation

## Default email handoff

The forms work without credentials. Check that the mailbox at hello@whatgetsclicks.com receives mail before launch. The visitor opens a prefilled draft and sends it in their mail app. Copy message provides a fallback. Draft events measure intent only. There is no confirmation that the visitor pressed Send.

## Optional direct delivery

Set RESEND_API_KEY and ENQUIRY_FROM in the server environment and restart the server. Use a verified sender on an authenticated domain. The API posts plain text to the fixed mailbox, sets the visitor as Reply-To and checks for a successful provider response with a message ID. A successful result means accepted for delivery. Review bounces separately in Resend. On delivery errors the form offers the draft and copy options. Duplicate requests with identical content share a Resend idempotency key.

## Optional monthly subscriptions

Set STRIPE_SECRET_KEY to a Stripe test secret and STRIPE_CHECKOUT_ENABLED to true in the server environment. Set CHECKOUT_ORIGIN to the exact public HTTPS origin serving the site, without a path. It defaults to https://whatgetsclicks.com. For local testing use http://localhost:3000. Keep the return origin identical to the form origin so the checkout verification cookie can be read. Never put these keys in client code, logs or NEXT_PUBLIC variables.

Visitors can open Stripe after preparing a brief or after the provider accepts one. For reliable brief collection, enable direct delivery before selling live subscriptions. Email handoff alone cannot verify a sent brief. The server sets recurring USD amounts of 299 for one service, 499 for two and 699 for three. Each charge covers one month of management and excludes ad spend. Stripe-hosted Checkout collects payment details. The email and service selection go to Stripe. The brief stays out of Stripe. The session ID lives in a narrowly scoped HTTP-only cookie for one day. A return URL alone cannot confirm a payment.

Test one, two and three selections in Stripe test mode. Verify recurring monthly amounts, return and cancel paths and payment status in the dashboard. Configure business details, receipt settings, tax handling, cancellation terms and the customer portal before switching to a live key. This integration uses inline prices and the standard checkout.stripe.com hosted domain.

Fulfilment is manual. Match the customer email and subscription metadata in Stripe to the brief. Verify a paid invoice and active subscription before onboarding. Monitor failed renewals, refunds and cancellations in Stripe independently of browser returns. Add signed, idempotent Stripe webhook processing before automating fulfilment. To stop accepting new checkouts, remove the enable flag. This does not cancel existing subscriptions.

## Production checks

Keep the original Host and Origin headers intact. Configure trusted proxy IP forwarding and edge rate limits on both POST endpoints. The built-in limiter is per server instance. Validate privacy disclosures and retention practices against the services enabled. With analytics consent, generate_lead records provider acceptance, begin_checkout records a redirect to Stripe, and email_draft_opened and email_draft_copied record handoff actions. No enquiry contents or email addresses are sent in these events.
