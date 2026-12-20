import { Store } from "@/types/store";

/**
 * Operational store configuration seed.
 * All zone fees, minimums, and opening hours are placeholders marked
 * `⟦CONFIRM WITH MANAGER⟧` until verified in P1.
 */
export const STORE_SEED: Store = Store.parse({
  name: "Bun N Crust",
  isOpen: true,
  hours: {
    daysLabel: {
      en: "Mon–Sun ⟦CONFIRM WITH MANAGER⟧",
      ur: "پیر تا اتوار ⟦CONFIRM WITH MANAGER⟧",
    },
    opensAt: "12:00 PM",
    closesAt: "02:00 AM",
    confirmationNote: "⟦CONFIRM WITH MANAGER⟧",
  },
  defaultEtaTakeaway: {
    min: 30,
    max: 45,
  },
  defaultEtaDelivery: {
    min: 30,
    max: 45,
  },
  deliveryZones: [
    {
      id: "h-13",
      name: {
        en: "Sector H-13 (NUST / nearby) ⟦CONFIRM WITH MANAGER⟧",
        ur: "سیکٹر H-13 ⟦CONFIRM WITH MANAGER⟧",
      },
      fee: 100,
      minOrder: 500,
      available: true,
      confirmationNote: "⟦CONFIRM WITH MANAGER⟧ fee & minimum order",
    },
    {
      id: "g-13",
      name: {
        en: "Sector G-13 ⟦CONFIRM WITH MANAGER⟧",
        ur: "سیکٹر G-13 ⟦CONFIRM WITH MANAGER⟧",
      },
      fee: 150,
      minOrder: 800,
      available: true,
      confirmationNote: "⟦CONFIRM WITH MANAGER⟧ fee & minimum order",
    },
  ],
  paymentMethods: ["cash"],
  confirmationNote: "Demo only. ⟦CONFIRM WITH MANAGER⟧ hours, open status, zones, gates, fees, minimums, ETAs and cash policy.",
});
