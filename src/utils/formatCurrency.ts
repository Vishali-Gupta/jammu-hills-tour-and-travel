export function formatINR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) {
    return 'On Request';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
