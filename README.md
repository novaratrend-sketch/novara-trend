# NOVARA TREND starter

Mobile-first Ghana-focused storefront starter using Netlify Functions and Paystack hosted checkout.

## Files
- `index.html` — storefront and cart/checkout
- `styles.css` — responsive black and champagne-gold design
- `store.js` — demonstration product catalogue and cart behaviour
- `success.html` — payment verification result page
- `netlify.toml` — Netlify publish and functions configuration
- `netlify/functions/initialize-payment.js` — creates a Paystack checkout session
- `netlify/functions/verify-payment.js` — verifies a Paystack transaction

## Deploy
1. Upload the contents of this folder to the **root** of your GitHub repository. `index.html` must be visible directly in the repository file list.
2. Import the repository into Netlify.
3. Use branch `main`, leave build command blank, set publish directory to `.`, and functions directory to `netlify/functions`.
4. In Netlify Site configuration → Environment variables, add `PAYSTACK_SECRET_KEY` with your Paystack **test secret key** first.
5. Deploy and test using Paystack test payment details. Switch to a live secret key only after your Paystack business account is approved and you have tested the flow.

## Important before selling
- The four products and prices are placeholders for demonstration only. Replace them with real supplier-approved products, prices, stock, delivery fees, and product images.
- Do not put a Paystack secret key in `store.js`, HTML, or GitHub.
- This starter does not include a permanent order database, admin dashboard, supplier fulfilment automation, shipping integration, or email/SMS notifications. Confirm orders and supplier stock manually until those systems are added.
- Paystack payment verification confirms the payment transaction; it does not by itself create a permanent order record.
- Add a real customer-support WhatsApp number and publish clear delivery, refund, and privacy policies before launch.
