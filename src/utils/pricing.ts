import type { CurrencyCode, Grade, Product } from '../types'

/** Illustrative exchange rates for the demo only — not live market rates. */
export const DEMO_RATES: Record<CurrencyCode, number> = { USD: 1, EUR: 0.92, GBP: 0.79, KES: 129 }

export const CURRENCIES: { code: CurrencyCode; label: string }[] = [
  { code: 'USD', label: 'US Dollar' },
  { code: 'EUR', label: 'Euro' },
  { code: 'GBP', label: 'Pound sterling' },
  { code: 'KES', label: 'Kenyan shilling' },
]

const GRADE_FACTOR: Record<Grade, number> = { Premium: 1.15, A: 1, B: 0.85 }

/** Indicative USD unit price per stem for a configured product. */
export function unitPriceUSD(product: Product, length: number, grade: Grade): number {
  const steps = Math.max(0, product.stemLengths.indexOf(length))
  const lengthFactor = 1 + steps * 0.12
  return round(product.basePrice * lengthFactor * GRADE_FACTOR[grade], 3)
}

export function convert(usd: number, currency: CurrencyCode): number {
  return usd * DEMO_RATES[currency]
}

export function formatMoney(usd: number, currency: CurrencyCode, opts: { perStem?: boolean } = {}): string {
  const value = convert(usd, currency)
  const digits = opts.perStem ? (currency === 'KES' ? 2 : 3) : 2
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency,
    currencyDisplay: 'code',
    minimumFractionDigits: opts.perStem && currency !== 'KES' ? 2 : digits,
    maximumFractionDigits: digits,
  }).format(value)
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-GB').format(n)
}

export function round(n: number, dp = 2): number {
  const f = 10 ** dp
  return Math.round(n * f) / f
}

/** Quantities are ordered in whole bunches and never below the MOQ. */
export function normaliseQuantity(product: Product, qty: number): number {
  const step = product.stemsPerBunch
  const rounded = Math.ceil(Math.max(qty, 0) / step) * step
  return Math.max(product.moq, rounded)
}

export function boxesFor(product: Product, stems: number): number {
  return Math.ceil(stems / (product.stemsPerBunch * product.bunchesPerBox))
}
