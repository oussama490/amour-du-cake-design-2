/**
 * Future order → quote → payment lifecycle statuses.
 * None are connected yet: they document the interface architecture for a
 * later backend phase, without claiming that payment works today.
 */
export type OrderLifecycleStatus =
  | "Draft"
  | "Submitted"
  | "Under review"
  | "Quote sent"
  | "Awaiting payment"
  | "Confirmed"
  | "Completed"
  | "Cancelled";

export type FuturePaymentMode =
  | "full-fixed"
  | "quote-then-link"
  | "deposit-after-confirm"
  | "full-after-confirm";

/**
 * Planned hybrid model — shown only as a reassuring explanation.
 * No price, deposit or payment method is announced.
 */
export const hybridPaymentOutline = {
  title: "How payment will work",
  lead: "Today, you send a request. No payment is taken on the website.",
  points: [
    {
      title: "Starting from a presented creation",
      body: "Once the project is confirmed together, a secure payment link may be sent for full payment or a deposit — depending on what was agreed.",
    },
    {
      title: "Fully custom creation",
      body: "The request is reviewed first. Price and availability are confirmed by Amour du Cake, then a payment link may follow.",
    },
    {
      title: "Manual review",
      body: "Every request is read before any confirmation. Nothing is reserved or charged automatically.",
    },
  ],
  disclaimer:
    "Exact arrangements (deposit, full payment, timelines) will be clarified at confirmation. They are not listed here yet.",
} as const;

/** localStorage key for the request draft — browser-side only. */
export const ORDER_DRAFT_KEY = "amour-du-cake:order-draft:v3";
