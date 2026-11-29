import { Funnel, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { FilterPanel } from '../../components/marketplace/FilterPanel'
import { useCatalogueFilters, type SortKey } from '../../components/marketplace/useCatalogueFilters'
import { ProductCard } from '../../components/products/ProductCard'
import { Button, DemoTag, EmptyState, Modal } from '../../components/ui'
import { useApp } from '../../context/AppContext'
import { categoryById } from '../../data/categories'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { cn } from '../../utils/cn'
import { CURRENCIES, formatMoney } from '../../utils/pricing'

const SORTS: { v: SortKey; l: string }[] = [
  { v: 'featured', l: 'Featured' },
  { v: 'name', l: 'Name A–Z' },
  { v: 'price-asc', l: 'Price: low to high' },
  { v: 'price-desc', l: 'Price: high to low' },
  { v: 'newest', l: 'Newest' },
]

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <button type="button" onClick={onRemove} className="inline-flex items-center gap-1.5 bg-forest-100 px-2.5 py-1 text-[12.5px] font-semibold text-forest hover:bg-forest hover:text-ivory" aria-label={`Remove filter ${label}`}>
      {label} <X size={13} />
    </button>
  )
}

export default function MarketplacePage() {
  useDocumentTitle('Explore flowers')
  const ctl = useCatalogueFilters()
  const { filters, results, set, toggle, clearAll, activeCount, view } = ctl
  const { currency, setCurrency } = useApp()
  const [drawer, setDrawer] = useState(false)

  const chips: { label: string; remove: () => void }[] = [
    ...(filters.q ? [{ label: `“${filters.q}”`, remove: () => set('q', null) }] : []),
    ...filters.category.map((c) => ({ label: categoryById[c]?.name ?? c, remove: () => toggle('category', c) })),
    ...filters.colour.map((c) => ({ label: c, remove: () => toggle('colour', c) })),
    ...filters.length.map((l) => ({ label: `${l} cm`, remove: () => toggle('length', String(l)) })),
    ...filters.grade.map((g) => ({ label: `Grade ${g}`, remove: () => toggle('grade', g) })),
    ...filters.availability.map((a) => ({ label: a, remove: () => toggle('availability', a) })),
    ...(filters.variety ? [{ label: filters.variety, remove: () => set('variety', null) }] : []),
    ...(filters.maxPrice !== null ? [{ label: `≤ ${formatMoney(filters.maxPrice, currency, { perStem: true })}`, remove: () => set('max', null) }] : []),
  ]

  return (
    <>
      <section className="border-b border-sand bg-white">
        <div className="container-x py-12 sm:py-16">
          <div className="flex items-center gap-3"><p className="eyebrow">Marketplace</p><DemoTag>Sample catalogue</DemoTag></div>
          <h1 className="display mt-3 text-5xl text-forest sm:text-6xl">Explore Our Flower Collection</h1>
          <p className="mt-4 max-w-2xl text-lg text-stone">Discover a diverse selection of Kenyan flowers, with specifications designed to make wholesale sourcing easier.</p>
          <div className="relative mt-8 max-w-2xl">
            <Search size={19} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-stone" />
            <label htmlFor="search" className="sr-only">Search flowers or varieties</label>
            <input id="search" type="search" value={filters.q} onChange={(e) => set('q', e.target.value)} placeholder="Search by flower name or variety, e.g. Freedom, carnation, white" className="w-full border-[1.5px] border-line bg-ivory py-3.5 pr-4 pl-11 text-[15px] focus:border-forest focus:bg-white focus:outline-none" />
          </div>
        </div>
      </section>

      <div className="container-x grid gap-10 py-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            <div className="flex items-center justify-between pb-2">
              <p className="flex items-center gap-2 font-heading font-bold text-forest"><SlidersHorizontal size={17} />Filters</p>
              {activeCount > 0 && <button type="button" onClick={clearAll} className="text-[13px] text-forest underline underline-offset-2">Clear all</button>}
            </div>
            <FilterPanel ctl={ctl} />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <p className="num text-sm text-stone" aria-live="polite"><b className="text-charcoal">{results.length}</b> {results.length === 1 ? 'flower' : 'flowers'}</p>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="secondary" size="sm" className="lg:hidden" onClick={() => setDrawer(true)}>
                <Funnel size={15} /> Filters {activeCount > 0 && `(${activeCount})`}
              </Button>
              <label className="flex items-center gap-2 text-sm">
                <span className="hidden text-stone sm:inline">Sort</span>
                <select value={filters.sort} onChange={(e) => set('sort', e.target.value === 'featured' ? null : e.target.value)} className="h-9 border border-line bg-white px-2 text-[13px] font-semibold focus:border-forest focus:outline-none" aria-label="Sort products">
                  {SORTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
                </select>
              </label>
              <select value={currency} onChange={(e) => setCurrency(e.target.value as typeof currency)} className="h-9 border border-line bg-white px-2 text-[13px] font-semibold focus:border-forest focus:outline-none" aria-label="Display currency">
                {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
              </select>
              <div className="flex border border-line bg-white" role="group" aria-label="Layout">
                {(['grid', 'list'] as const).map((v) => (
                  <button key={v} type="button" aria-pressed={view === v} aria-label={`${v} view`} onClick={() => set('view', v === 'grid' ? null : v)} className={cn('flex h-9 w-9 items-center justify-center', view === v ? 'bg-forest text-ivory' : 'text-stone hover:text-forest')}>
                    {v === 'grid' ? <LayoutGrid size={16} /> : <List size={16} />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-4">
              {chips.map((c) => <Chip key={c.label} label={c.label} onRemove={c.remove} />)}
              <button type="button" onClick={clearAll} className="ml-1 text-[13px] text-forest underline underline-offset-2">Clear all</button>
            </div>
          )}

          <div className="pt-6">
            {results.length === 0 ? (
              <EmptyState icon={<Search size={24} />} title="No flowers match these filters" action={<Button onClick={clearAll}>Clear all filters</Button>}>
                Try removing a filter or searching for a different variety.
              </EmptyState>
            ) : view === 'list' ? (
              <div className="grid gap-3">{results.map((p) => <ProductCard key={p.id} product={p} view="list" />)}</div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{results.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            )}
          </div>
          <p className="mt-8 text-xs text-stone">Indicative prices shown per stem at the shortest length, grade A, using fixed demo exchange rates. Final prices depend on season, specification, volume and freight terms.</p>
        </div>
      </div>

      <Modal open={drawer} onClose={() => setDrawer(false)} title={`Filters${activeCount ? ` (${activeCount})` : ''}`}>
        <FilterPanel ctl={ctl} />
        <div className="sticky bottom-0 -mx-6 -mb-6 mt-4 grid grid-cols-2 gap-3 border-t border-line bg-ivory p-4">
          <Button variant="secondary" onClick={clearAll}>Clear all</Button>
          <Button onClick={() => setDrawer(false)}>Show {results.length} results</Button>
        </div>
      </Modal>
    </>
  )
}
