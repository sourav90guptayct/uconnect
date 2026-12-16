# ConnectLH product datasheets

- [x] Generate 44 branded PDFs for every listed ConnectLH product that lacked an official download, using only existing catalogue specifications; all pages passed text and visual QA.
- [x] Add downloads to every category while preserving the three official dish datasheets and two existing PoE PDFs — all 49 unique PDF responses verified in the preview, including a real click.
- [x] Validate desktop/phone layout, no horizontal overflow, 15 passing tests and successful preview builds.

# Antenna product page

- [x] Add 29CLH4959 page using existing PDF specifications and enquiry links.
- [x] Link catalogue, register route and add metadata/sitemap entry.
- [x] Verify catalogue navigation, PDF, enquiry and desktop/mobile layout.

# Dish-antenna box QR codes

- [x] Create unique print-ready QR codes for 29CLH4959, 32CLH4959 and 34CLH4959.
- [x] Add model-specific product/support pages with datasheets, installation support and packing-list requests.
- [x] Lead each QR scan to its model-specific product page; verify the encoded destination and page on desktop/phone.
- [ ] Publish official installation videos — user confirmed they are currently in production; add links when supplied.
- [ ] Add exact packing lists — waiting on verified packing-list documents from the user.
- [x] Add direct links from /products/antennas to all three dish model pages with specifications, datasheet and sales enquiry — verified 2026-12-09 on desktop and phone; encoded destinations and card links tested.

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
# Revised antenna datasheets

- [x] Add user-confirmed compatible OEM radios and telecom, railway and Indian defence applications to both antenna catalogue views and all three model pages — 11 tests pass; all five pages checked at desktop and phone sizes with no horizontal overflow.

- [x] Add the three uploaded installation manuals to their matching support pages — all PDFs match uploads exactly, links open in new tabs, phone layout verified, and 10 antenna tests pass with QR destinations unchanged.

- [x] Replace all three datasheet downloads with the uploaded revised PDFs.
- [x] Correct the confirmed 29 dBi model to CLHDPDA29DBI while retaining its printed QR destination.
- [x] Use filename model labels CLHDPDA32DBI and CLHDPDA35DBI — confirmed by user; retain datasheet gain values of 32 ±1 and 34 ±1 dBi.
- [x] Verify revised downloads and model labels on the catalogue and support pages — seven tests passed; catalogue navigation and phone pages checked; all three downloaded PDFs match uploaded files exactly.
