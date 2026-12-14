export function quote(rules, nights) {
  const subtotal = rules.baseRateCents * nights
  const discount = Math.round((subtotal * rules.loyaltyDiscountPercent) / 100)
  const taxable = subtotal - discount

  const nightlyTax = Math.round(
    ((taxable / nights) * rules.taxPercent) / 100
  )

  return taxable + nightlyTax * nights
}
