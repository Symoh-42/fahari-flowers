import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { productById } from '../data/products'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Colour, CurrencyCode, Grade, QuoteItem, QuoteMeta } from '../types'
import { normaliseQuantity, unitPriceUSD } from '../utils/pricing'

interface Toast {
  id: number
  message: string
}

interface AppState {
  items: QuoteItem[]
  itemCount: number
  stemCount: number
  subtotalUSD: number
  addItem: (input: { productId: string; colour: Colour; length: number; grade: Grade; quantity: number }) => void
  updateItem: (key: string, patch: Partial<Pick<QuoteItem, 'colour' | 'length' | 'grade' | 'quantity'>>) => void
  removeItem: (key: string) => void
  clearQuote: () => void
  meta: QuoteMeta
  setMeta: (patch: Partial<QuoteMeta>) => void
  currency: CurrencyCode
  setCurrency: (c: CurrencyCode) => void
  saved: string[]
  toggleSaved: (productId: string) => void
  buyerId: string | null
  signIn: (id: string) => void
  signOut: () => void
  toasts: Toast[]
  notify: (message: string) => void
}

const Ctx = createContext<AppState | null>(null)

const itemKey = (i: Pick<QuoteItem, 'productId' | 'colour' | 'length' | 'grade'>) => `${i.productId}|${i.colour}|${i.length}|${i.grade}`

const EMPTY_META: QuoteMeta = { destinationCountry: '', deliveryDate: '', packaging: 'Standard boxes', instructions: '' }

export function AppProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<QuoteItem[]>('fahari-demo-quote', [])
  const [meta, setMetaState] = useLocalStorage<QuoteMeta>('fahari-demo-quote-meta', EMPTY_META)
  const [currency, setCurrency] = useLocalStorage<CurrencyCode>('fahari-demo-currency', 'USD')
  const [saved, setSaved] = useLocalStorage<string[]>('fahari-demo-saved', [])
  const [buyerId, setBuyerId] = useLocalStorage<string | null>('fahari-demo-buyer', null)
  const [toasts, setToasts] = useState<Toast[]>([])
  const nextId = useRef(1)

  const notify = useCallback((message: string) => {
    const id = nextId.current++
    setToasts((t) => [...t, { id, message }])
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])

  const addItem: AppState['addItem'] = useCallback(
    ({ productId, colour, length, grade, quantity }) => {
      const product = productById[productId]
      if (!product) return
      const key = itemKey({ productId, colour, length, grade })
      setItems((prev) => {
        const existing = prev.find((i) => i.key === key)
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, quantity: normaliseQuantity(product, i.quantity + quantity) } : i))
        }
        return [...prev, { key, productId, colour, length, grade, quantity: normaliseQuantity(product, quantity) }]
      })
      notify(`${product.name} added to your quotation`)
    },
    [setItems, notify],
  )

  const updateItem: AppState['updateItem'] = useCallback(
    (key, patch) => {
      setItems((prev) => {
        const current = prev.find((i) => i.key === key)
        if (!current) return prev
        const product = productById[current.productId]
        const next: QuoteItem = { ...current, ...patch }
        next.quantity = normaliseQuantity(product, next.quantity)
        next.key = itemKey(next)
        const others = prev.filter((i) => i.key !== key)
        const clash = others.find((i) => i.key === next.key)
        if (clash) {
          return others.map((i) => (i.key === next.key ? { ...i, quantity: normaliseQuantity(product, i.quantity + next.quantity) } : i))
        }
        return prev.map((i) => (i.key === key ? next : i))
      })
    },
    [setItems],
  )

  const removeItem = useCallback((key: string) => setItems((prev) => prev.filter((i) => i.key !== key)), [setItems])
  const clearQuote = useCallback(() => setItems([]), [setItems])
  const setMeta = useCallback((patch: Partial<QuoteMeta>) => setMetaState((m) => ({ ...m, ...patch })), [setMetaState])
  const toggleSaved = useCallback(
    (id: string) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])),
    [setSaved],
  )

  const value = useMemo<AppState>(() => {
    const valid = items.filter((i) => productById[i.productId])
    return {
      items: valid,
      itemCount: valid.length,
      stemCount: valid.reduce((n, i) => n + i.quantity, 0),
      subtotalUSD: valid.reduce((n, i) => n + unitPriceUSD(productById[i.productId], i.length, i.grade) * i.quantity, 0),
      addItem,
      updateItem,
      removeItem,
      clearQuote,
      meta,
      setMeta,
      currency,
      setCurrency,
      saved,
      toggleSaved,
      buyerId,
      signIn: (id: string) => setBuyerId(id),
      signOut: () => setBuyerId(null),
      toasts,
      notify,
    }
  }, [items, addItem, updateItem, removeItem, clearQuote, meta, setMeta, currency, setCurrency, saved, toggleSaved, buyerId, setBuyerId, toasts, notify])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
