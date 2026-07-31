const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Format paise-free INR amounts for display (e.g. 2499 → ₹2,499). */
export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}

/** Compact format for tight UI spaces. */
export function formatINRCompact(amount: number): string {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1).replace(/\.0$/, "")}L`;
  }
  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return formatINR(amount);
}
