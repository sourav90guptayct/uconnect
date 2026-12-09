# Antenna product page

- [x] Add 29CLH4959 page using existing PDF specifications and enquiry links.
- [x] Link catalogue, register route and add metadata/sitemap entry.
- [x] Verify catalogue navigation, PDF, enquiry and desktop/mobile layout.

# Dish-antenna box QR codes

- [x] Create print-ready box QR codes for the dish antennas — 2026-12-09: one shared code for all three models per user request, encoded to https://uconnecttech.com/products?category=antennas.
- [x] Keep model-specific product/support pages with datasheets, installation support and packing-list requests; the shared code opens the dish antenna listing where all three models are linked.
- [ ] Restore model-specific box QR codes — switch each model back to its own page once the user wants per-model codes again.
- [ ] Publish official installation videos — user confirmed they are currently in production; add links when supplied.
- [ ] Add exact packing lists — waiting on verified packing-list documents from the user.

# Customer acquisition and payments

- [x] Connect user's own Shopify store xzqtz8-pn (created under sourav90.gupta@gmail.com) — connected 2026-11-08; earlier replacement stores disconnected.
- [x] Re-import and verify catalogue prices on the connected store — 74 products recreated at approved InfiniteIOT INR prices; RUT200 verified at ₹8,631 on /product/teltonika-rut200; unavailable until stock is set.
- [x] Display live Shopify prices on matching Teltonika catalogue models and link to on-site purchase pages — exact model matching and unavailable inventory rules tested; desktop/mobile navigation verified.
- [ ] Prepare first ad campaign — waiting on goal, audience, market and language choices.
- [x] Check payment-provider eligibility and existing payment/Cloud setup — external Supabase blocks built-in Stripe/Paddle; no existing payment code found.
- [x] Enable Shopify for antenna/networking orders — store claimed and trial started; external Supabase preserved.
- [x] Verify real Shopify shop API and empty-cart drawer on desktop/phone — no products exist, so add-to-cart and payment completion cannot yet be tested.
- [x] Research InfiniteIOT prices — 75 public model prices in INR found; Shopify currency confirmed INR. Tax treatment, exact regional SKUs and uConnect stock are not verified.
- [x] Import approved Teltonika prices — 74 exact catalogue matches created in Shopify; all INR prices read back and verified, inventory tracked with overselling denied. RUTM31 excluded because it is not in the verified technical catalogue.
- [x] Confirm Shopify inventory updated — on 2026-11-09 the current xzqtz8-pn Storefront API returns 74 products, 50 available for sale; RUT200 at ₹8,631 successfully adds to a real cart. Exact quantities are not exposed by the Storefront API.
- [ ] Verify regional order SKUs and international shipping markets — exact regional SKUs unverified; checkout currently offers India only.
- [ ] Verify GST added at checkout — fresh product → cart → checkout rechecked 2026-11-12: initially ₹8,631 includes ₹1,316.59 tax, but GST disappears after Kolkata, West Bengal 700001 delivery entry. Subtotal ₹8,631 plus shipping ₹379 totals ₹9,010 with no tax line; owner must review India tax registration/settings. No new order placed or payment attempted.
- [x] Test real add-to-cart and checkout opening — RUT200 at ₹8,631 reaches Shopify checkout in a new tab.
- [x] Complete test payment — 2026-11-10 verified product → cart drawer → Shopify checkout → Kolkata shipping ₹379 → documented Razorpay Visa test card → demo bank Success → Shopify “Your order is confirmed”, confirmation #V47GA89AH, total ₹9,010. Test payment only; no real card used. Owner should not fulfil this test order; GST remains blocked separately.