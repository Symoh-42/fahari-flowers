import { Heart, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { categoryById } from '../../data/categories'
import type { Product } from '../../types'
import { cn } from '../../utils/cn'
import { formatMoney, formatNumber, unitPriceUSD } from '../../utils/pricing'
import { AvailabilityBadge, Button, buttonClass } from '../ui'

export function defaultConfig(p: Product) {
  return { colour: p.colour, length: p.stemLengths[0], grade: p.grades.includes('A') ? ('A' as const) : p.grades[0] }
}

function SaveButton({ product, className }: { product: Product; className?: string }) {
  const { saved, toggleSaved } = useApp()
  const on = saved.includes(product.id)
  return (
    <button
      type="button"
      onClick={() => toggleSaved(product.id)}
      aria-pressed={on}
      aria-label={on ? `Remove ${product.name} from saved flowers` : `Save ${product.name}`}
      className={cn('flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-105', className)}
    >
      <Heart size={17} className={on ? 'fill-blush text-[#b0463a]' : 'text-forest'} />
    </button>
  )
}

export function ProductCard({ product, view = 'grid' }: { product: Product; view?: 'grid' | 'list' }) {
  const { addItem, currency } = useApp()
  const cfg = defaultConfig(product)
  const price = unitPriceUSD(product, cfg.length, cfg.grade)
  const add = () => addItem({ productId: product.id, ...cfg, quantity: product.moq })
  const href = `/flowers/${product.slug}`
  const lengths = `${product.stemLengths[0]}–${product.stemLengths[product.stemLengths.length - 1]} cm`

  if (view === 'list') {
    return (
      <article className="card group grid grid-cols-[110px_1fr] gap-4 p-3 sm:grid-cols-[160px_1fr_auto] sm:gap-6 sm:p-4">
        <Link to={href} className="relative block aspect-square overflow-hidden bg-sand">
          <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        </Link>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="eyebrow">{categoryById[product.category].name}</p>
            <AvailabilityBadge value={product.availability} />
          </div>
          <h3 className="mt-1.5 font-display text-2xl leading-tight font-semibold text-forest">
            <Link to={href} className="hover:underline">{product.name}</Link>
          </h3>
          <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-[12.5px] text-stone sm:grid-cols-4">
            <div><dt className="sr-only">Variety</dt><dd>{product.variety}</dd></div>
            <div><dt className="sr-only">Colour</dt><dd>{product.colour}</dd></div>
            <div><dt className="sr-only">Stem length</dt><dd>{lengths}</dd></div>
            <div><dt className="sr-only">Grade</dt><dd>Grades {product.grades.join(' · ')}</dd></div>
          </dl>
        </div>
        <div className="col-span-2 flex items-end justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end">
          <div className="sm:text-right">
            <p className="text-[10px] tracking-[0.08em] text-stone uppercase">Indicative · from</p>
            <p className="num font-heading text-xl font-extrabold">{formatMoney(price, currency, { perStem: true })}<span className="text-xs font-semibold text-stone"> /stem</span></p>
            <p className="num text-[11px] text-stone">MOQ {formatNumber(product.moq)} stems</p>
          </div>
          <div className="flex gap-2">
            <Link to={href} className={buttonClass({ size: 'sm', variant: 'secondary' })}>Details</Link>
            <Button size="sm" onClick={add}><Plus size={15} />Add to Quote</Button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="card group flex flex-col">
      <div className="relative aspect-[4/3.6] overflow-hidden bg-sand">
        <Link to={href} tabIndex={-1} aria-hidden="true">
          <img src={product.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
        </Link>
        <AvailabilityBadge value={product.availability} className="absolute top-3 left-3" />
        <SaveButton product={product} className="absolute top-3 right-3" />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="eyebrow">{categoryById[product.category].name}</p>
        <h3 className="mt-1.5 font-display text-[26px] leading-[1.05] font-semibold text-forest">
          <Link to={href} className="hover:underline decoration-1 underline-offset-4">{product.name}</Link>
        </h3>
        <p className="mt-2 font-mono text-[12px] leading-relaxed text-stone">
          {product.variety} · {product.colour} · {lengths} · Grade {product.grades.join('/')}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="text-[10px] tracking-[0.08em] text-stone uppercase">Indicative · demo</p>
            <p className="num font-heading text-lg font-extrabold">
              {formatMoney(price, currency, { perStem: true })}
              <span className="text-xs font-semibold text-stone"> /stem</span>
            </p>
            <p className="num text-[11px] text-stone">MOQ {formatNumber(product.moq)} stems</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link to={href} className={buttonClass({ size: 'sm', variant: 'secondary' })}>View Details</Link>
          <Button size="sm" onClick={add} aria-label={`Add ${product.name} to quote`}><Plus size={15} />Add to Quote</Button>
        </div>
      </div>
    </article>
  )
}
