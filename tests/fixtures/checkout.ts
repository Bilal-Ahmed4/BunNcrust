import { CreateOrderInput } from "@/types/order";

// Synthetic test data only. No contact, order or test event is sent externally.
export const takeaway = CreateOrderInput.parse({
  mode: "takeaway",
  lines: [{
    lineId: "line-1",
    itemId: "malai-boti-pizza",
    selected: {},
    quantity: 2,
    unitPriceSeen: 1350,
    forWhom: "Private tag",
    note: "Private item instructions",
  }],
  contact: { name: "Demo customer", phone: "03000000000" },
  orderNote: "Shared instructions for all items in this test order",
  paymentMethod: "cash",
  locale: "ur",
});

export const address = {
  sector: "h-13",
  block: "Example block identifier longer than thirty characters",
  line1: "Example street",
  landmark: "The landmark here is deliberately longer than thirty characters",
  gateNote: "This handoff note must reach the ticket without truncation",
};

export const delivery = CreateOrderInput.parse({
  ...takeaway, mode: "delivery", address, deliveryFeeSeen: 100,
});
