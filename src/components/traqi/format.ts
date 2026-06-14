// Traqi AI — number / currency formatters (INR-first, matching the design project)

export function fmtINR(
  n: number,
  opts: { short?: boolean; decimals?: number } = {}
): string {
  const { short = false, decimals } = opts;
  if (short) {
    const abs = Math.abs(n);
    if (abs >= 1e7) return `₹${(n / 1e7).toFixed(decimals ?? 2)}Cr`;
    if (abs >= 1e5) return `₹${(n / 1e5).toFixed(decimals ?? 2)}L`;
    if (abs >= 1e3) return `₹${(n / 1e3).toFixed(decimals ?? 1)}k`;
    return `₹${Math.round(n)}`;
  }
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

export function fmtNum(n: number, opts: { short?: boolean } = {}): string {
  if (opts.short) {
    const abs = Math.abs(n);
    if (abs >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
    if (abs >= 1e3) return `${(n / 1e3).toFixed(1)}k`;
  }
  return Math.round(n).toLocaleString("en-IN");
}

export function pct(n: number, decimals = 1): string {
  return `${n >= 0 ? "+" : ""}${n.toFixed(decimals)}%`;
}

export function fmtX(n: number, decimals = 2): string {
  return `${n.toFixed(decimals)}×`;
}
