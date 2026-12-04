export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  return "Rp" + rounded.toLocaleString("id-ID");
}

export function formatCompactCount(count: number): string {
  if (count >= 1000) {
    const val = (count / 1000).toFixed(1).replace(/\.0$/, "");
    return `${val}k`;
  }
  return String(count);
}

export function generateOrderId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `PIB-2026-${num}`;
}

export function formatTimeNow(): string {
  return new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateShort(): string {
  return new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
