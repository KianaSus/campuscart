const idrFormatter = new Intl.NumberFormat("id-ID");

export function formatIDR(amount: number): string {
  return `Rp ${idrFormatter.format(Math.round(amount))}`;
}

export function formatOrderDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
