/** Parse user input like "1,500.50" into a number. Returns 0 for empty or invalid input. */
export function parseAmount(input: string): number {
  const n = Number(input.replace(/,/g, '').trim());
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export const toMinor = (amount: number) => Math.round(amount * 100);

export function formatMoney(minor: number, currency: string): string {
  try {
    return new Intl.NumberFormat([], { style: 'currency', currency, maximumFractionDigits: 2 }).format(minor / 100);
  } catch {
    return `${currency} ${(minor / 100).toFixed(2)}`;
  }
}

export const ZAKAT_RATE = 0.025;

export interface ZakatInput {
  cash: number;
  gold: number;
  silver: number;
  investments: number;
  business: number;
  debts: number;
  /** Value of the nisab threshold in the same currency. The user enters today's figure. */
  nisab: number;
}

export function calculateZakat(i: ZakatInput) {
  const assets = i.cash + i.gold + i.silver + i.investments + i.business;
  const net = Math.max(0, assets - i.debts);
  const due = i.nisab > 0 && net >= i.nisab;
  return { assets, net, due, amount: due ? net * ZAKAT_RATE : 0 };
}
