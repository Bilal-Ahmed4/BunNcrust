# Integration Readiness (`OrderingProvider` → `VendorProvider` Seam)

**Status:** Design-time interface & mapping specification (P0).  
**Boundary Policy:** Vendor integration (ePOSmatic or similar third-party POS/ordering API) is **out of scope** for this semester. This project **never** calls private vendor endpoints, scrapes at scale, or hotlinks vendor CDN image URLs.

---

## 1. Architecture Seam (`src/lib/server/repo.ts`)

All Route Handlers interact exclusively with `OrderingProvider`:

```text
Route Handlers (/api/menu, /api/store, /api/orders, /api/staff/*)
   │
   ▼
OrderingProvider (interface)
   ├── MockProvider (active implementation)
   │     ├── MemoryRepository (dev, CI, unit/e2e tests — in-process state)
   │     └── RedisRepository  (shared demo state with atomic updates and 24-hour expiry)
   └── VendorProvider (future adapter — interface contract only, NOT implemented)
```

---

## 2. What a Future `VendorProvider` Implementation Would Require

1. **Written Owner & Vendor Authorisation:** Signed API credentials, rate-limit terms, webhook secrets, and sandbox environment from Bun N Crust's owner and vendor.
2. **Menu & Modifier Sync (`getMenu()`):**
   - Map vendor category IDs, item IDs, availability flags, and required modifier groups (e.g., pizza sizes, stuffed-crust styles) into Zod `Category` and `MenuItem` schemas (`src/types/menu.ts`).
   - Convert all currency values to integer PKR (`Rupees`) and preserve `source.verifiedOn` timestamps.
   - Cache product images locally or via an authorised CDN domain configured in `next.config.ts`.
3. **Store Status & Delivery Zones (`getStore()`):**
   - Map live open/closed status, kitchen prep-time overrides, H-13 delivery sector polygons/fees, and minimum order thresholds into `Store` (`src/types/store.ts`).
4. **Order Submission & Idempotency (`createOrder()`):**
   - Forward `Idempotency-Key` to prevent duplicate kitchen tickets on 3G/4G retries.
   - Reconcile vendor-side prices against `unitPriceSeen` and emit `PRICE_CHANGED` or `ITEM_SOLD_OUT` using the canonical `ApiErrorResponse` contract (`src/types/api.ts`) so customer recovery UI works identically.
5. **Status Webhooks (`getOrder()` / `cancelOrder()`):**
   - Map vendor kitchen statuses into `OrderStatus` (`received → confirmed → preparing → ready → out_for_delivery → completed | cancelled`) defined in `src/lib/order-state.ts`.
   - Enforce customer cancel eligibility (`received` or `confirmed` only) against vendor POS rules.
6. **Serverless Persistence Note:**
   - `MemoryRepository` resets on serverless cold starts and is not shared across instances. Multi-device testing (customer on phone + staff on tablet) and demo day require `REPOSITORY=redis` (Upstash Redis) in P4.
