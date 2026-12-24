# JSO Shop — Hoodie anonymous reservation (Tasks)

Implement as a separate reservation workflow; do not route guests through the existing authenticated Order/payment flow.

## 1. Domain and persistence
- [ ] Add a dedicated HoodieReservation entity (public confirmation code, product reference/name snapshot, size, quantity, unit price snapshot, customer name/phone, optional city/fulfillment note, status, timestamps).
- [ ] Add DbSet, constraints/indexes and EF migration for PostgreSQL.
- [ ] Ensure phone/name fields are not included in routine application logs.

## 2. Public API
- [ ] Add POST public reservation endpoint with rate limiting and server-side validation.
- [ ] Verify product is active/reservable and derive product name/price from database; never trust submitted price.
- [ ] Validate size T1–T6, quantity 1–99, name and phone.
- [ ] Return only public reservation code, status and confirmation message; no PII in URL.
- [ ] Add automated tests for anonymous success, invalid size/quantity, inactive product, rate limit and persistence.

## 3. Admin API
- [ ] Add admin list endpoint with status filter, details endpoint and status update endpoint.
- [ ] Restrict to SuperAdmin/ClubAdmin/ShopManager.
- [ ] Allow Pending → Confirmed/Cancelled and Confirmed → Fulfilled/Cancelled; validate transitions.
- [ ] Audit create and status changes; keep PII out of audit payloads.

## 4. Web frontend
- [ ] Add size selector T1–T6 and quantity control on product detail for the hoodie.
- [ ] Add guest reservation form (name, phone, optional city / fulfillment preference).
- [ ] Submit to public API and show confirmation code + payment-at-handover notice.
- [ ] Handle loading, API errors and duplicate submit; responsive and accessible form.
- [ ] Do not require login and do not call cart/order/payment APIs for this product reservation.

## 5. Admin frontend
- [ ] Add Reservations section in commerce admin.
- [ ] Show date, customer, phone, size, quantity, status and fulfillment note.
- [ ] Add status actions: confirm, cancel, mark fulfilled; details view and status filter.

## 6. Verification
- [ ] Backend Release build and test suite.
- [ ] Frontend lint/build and reservation component tests.
- [ ] Apply migration on clean PostgreSQL and verify persistence.
- [ ] End-to-end smoke test: anonymous submit → database row → admin list → status update.
- [ ] Confirm no payment is requested and existing authenticated checkout remains unchanged.
