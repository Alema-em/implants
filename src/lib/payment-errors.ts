const INTERNATIONAL_CARD_PATTERNS = [
  /international card/i,
  /international cards are not supported/i,
];

export function formatPaymentError(description: string | undefined): string {
  const message = description?.trim() || "Payment could not be completed.";

  if (INTERNATIONAL_CARD_PATTERNS.some((pattern) => pattern.test(message))) {
    return "That card is flagged as international by Razorpay. In test mode use Indian domestic card 5267 3181 8797 5449, or pick Netbanking → any bank → Success. Do not use a real card or 4111… in test mode.";
  }

  return message;
}
