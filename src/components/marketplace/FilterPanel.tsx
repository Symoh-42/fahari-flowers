import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { useApp } from '../../context/AppContext'
import { categories } from '../../data/categories'
import { allAvailability, allColours, allGrades, allLengths, allVarieties, products } from '../../data/products'
import { cn } from '../../utils/cn'
import { formatMoney } from '../../utils/pricing'
import { PRICE_CEILING, type useCatalogueFilters } from './useCatalogueFilters'

type Ctl = ReturnType<typeof useCatalogueFilters>

const SWATCH: Record<string, string> = {
  Red: '#b3263a', White: '#ffffff', Pink: '#e79bb0', Yellow: '#f2cf3a', Orange: '#ec8a45', Purple: '#7d4e9e', Cream: '#f3e7c8',
  Bicolour: 'linear-gradient(135deg,#f3e7c8 50%,#c0394b 50%)', Mixed: 'conic-gradient(#b3263a,#f2cf3a,#e79bb0,#ffffff,#b3263a)', Blue: '#5874b8', Green: '#4e7d5b',
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-b border-line py-5">
      <legend className="float-left mb-3 w-full font-heading text-[14px] font-bold text-forest">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  )
}

function CheckRow({ checked, onChange, label, count, swatch }: { checked: boolean; onChange: () => void; label: string; count?: number; swatch?: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-[14px] text-charcoal hover:text-forest">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className={cn('flex h-[17px] w-[17px] shrink-0 items-center justify-center border-[1.5px] transition peer-focus-visible:outline-2 peer-focus-visible:outline-gold', checked ? 'border-forest bg-forest' : 'border-[#b8b2a6] bg-white')}>
        {checked && <Check size={12} strokeWidth={3} className="text-ivory" />}
      </span>
      {swatch && <span className="h-3.5 w-3.5 rounded-full border border-line" style={{ background: swatch }} />}
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="num text-xs text-stone">{count}</span>}
    </label>
  )
}

export function FilterPanel({ ctl }: { ctl: Ctl }) {
  const { filters, toggle, set } = ctl
  const { currency } = useApp()
  const count = (fn: (p: (typeof products)[number]) => boolean) => products.filter(fn).length

  return (
    <div>
      <Group title="Category">
        {categories.map((c) => (
          <CheckRow key={c.id} label={c.name} checked={filters.category.includes(c.id)} onChange={() => toggle('category', c.id)} count={count((p) => p.category === c.id)} />
        ))}
      </Group>
      <Group title="Colour">
        <div className="grid grid-cols-2 gap-x-3">
          {allColours.map((c) => (
            <CheckRow key={c} label={c} swatch={SWATCH[c]} checked={filters.colour.includes(c)} onChange={() => toggle('colour', c)} />
          ))}
        </div>
      </Group>
      <Group title="Stem length">
        <div className="flex flex-wrap gap-2">
          {allLengths.map((l) => {
            const on = filters.length.includes(l)
            return (
              <button key={l} type="button" aria-pressed={on} onClick={() => toggle('length', String(l))} className={cn('num border-[1.5px] px-3 py-1.5 text-[13px] font-semibold transition', on ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest')}>
                {l} cm
              </button>
            )
          })}
        </div>
      </Group>
      <Group title="Grade">
        <div className="flex flex-wrap gap-2">
          {allGrades.map((g) => {
            const on = filters.grade.includes(g)
            return (
              <button key={g} type="button" aria-pressed={on} onClick={() => toggle('grade', g)} className={cn('border-[1.5px] px-3 py-1.5 text-[13px] font-semibold transition', on ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest')}>
                {g}
              </button>
            )
          })}
        </div>
      </Group>
      <Group title="Availability">
        {allAvailability.map((a) => (
          <CheckRow key={a} label={a} checked={filters.availability.includes(a)} onChange={() => toggle('availability', a)} count={count((p) => p.availability === a)} />
        ))}
      </Group>
      <Group title="Variety">
        <label htmlFor="variety" className="sr-only">Variety</label>
        <select id="variety" value={filters.variety} onChange={(e) => set('variety', e.target.value)} className="w-full border border-line bg-white px-3 py-2.5 text-[14px] focus:border-forest focus:outline-none">
          <option value="">All varieties</option>
          {allVarieties.map((v) => <option key={v} value={v}>{v}</option>)}
        </select>
      </Group>
      <Group title="Max price per stem">
        <input
          type="range"
          min={0.1}
          max={PRICE_CEILING}
          step={0.05}
          value={filters.maxPrice ?? PRICE_CEILING}
          onChange={(e) => set('max', Number(e.target.value) >= PRICE_CEILING ? null : e.target.value)}
          className="w-full accent-forest"
          aria-label="Maximum indicative price per stem"
        />
        <div className="num mt-1 flex justify-between text-xs text-stone">
          <span>{formatMoney(0.1, currency, { perStem: true })}</span>
          <span className="font-semibold text-forest">{filters.maxPrice === null ? 'Any price' : `Up to ${formatMoney(filters.maxPrice, currency, { perStem: true })}`}</span>
        </div>
      </Group>
    </div>
  )
}
