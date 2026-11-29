import { ArrowLeft, Heart, Info, MessageCircle, Package, Plus, Ruler, Scale, Sprout } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ProductCard } from '../../components/products/ProductCard'
import { AvailabilityBadge, Button, ButtonLink, DemoTag, EmptyState, Input, Modal, QuantityStepper, Textarea } from '../../components/ui'
import { useApp } from '../../context/AppContext'
import { categoryById } from '../../data/categories'
import { productById, products } from '../../data/products'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import type { Colour, Grade } from '../../types'
import { cn } from '../../utils/cn'
import { boxesFor, formatMoney, formatNumber, normaliseQuantity, unitPriceUSD } from '../../utils/pricing'

function OptionGroup<T extends string | number>({ label, options, value, onChange, render }: { label: string; options: T[]; value: T; onChange: (v: T) => void; render?: (v: T) => string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[12px] font-semibold tracking-[0.12em] text-stone uppercase">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={String(o)} type="button" aria-pressed={o === value} onClick={() => onChange(o)} className={cn('num min-w-[64px] border-[1.5px] px-3.5 py-2 text-[14px] font-semibold transition', o === value ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest')}>
            {render ? render(o) : String(o)}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function ProductDetailsPage() {
  const { slug = '' } = useParams()
  const product = productById[slug]
  const navigate = useNavigate()
  const { addItem, currency, saved, toggleSaved } = useApp()
  useDocumentTitle(product?.name ?? 'Flower not found')

  const [img, setImg] = useState(0)
  const [colour, setColour] = useState<Colour>(product?.colour ?? 'Red')
  const [length, setLength] = useState(product?.stemLengths[0] ?? 0)
  const [grade, setGrade] = useState<Grade>('A')
  const [qty, setQty] = useState(product?.moq ?? 0)
  const [modal, setModal] = useState<null | 'availability' | 'sales'>(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!product) return
    setImg(0)
    setColour(product.colour)
    setLength(product.stemLengths[Math.min(1, product.stemLengths.length - 1)])
    setGrade(product.grades.includes('A') ? 'A' : product.grades[0])
    setQty(product.moq * 2)
  }, [product])

  const related = useMemo(() => (product ? products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4) : []), [product])

  if (!product)
    return (
      <div className="container-x py-24">
        <EmptyState icon={<Sprout size={24} />} title="This flower isn’t in the demo catalogue" as="h1" action={<ButtonLink to="/flowers">Back to marketplace</ButtonLink>}>
          The link may be out of date. Browse the full collection instead.
        </EmptyState>
      </div>
    )

  const unit = unitPriceUSD(product, length, grade)
  const total = unit * qty
  const isSaved = saved.includes(product.id)
  const specs: [string, string][] = [
    ['Category', categoryById[product.category].name],
    ['Variety', product.variety],
    ['Colour', colour],
    ['Stem length', `${length} cm`],
    ['Grade', grade],
    ['Packaging', product.packaging],
    ['Minimum order', `${formatNumber(product.moq)} stems`],
    ['Samples', product.sampleAvailable ? 'Available on request (demo)' : 'Not available this season'],
  ]

  return (
    <>
      <div className="container-x pt-6 text-[13px] text-stone">
        <button type="button" onClick={() => navigate(-1)} className="mr-3 inline-flex items-center gap-1 font-semibold text-forest hover:underline"><ArrowLeft size={14} />Back</button>
        <Link to="/flowers" className="hover:text-forest">Flowers</Link> / <Link to={`/flowers?category=${product.category}`} className="hover:text-forest">{categoryById[product.category].name}</Link> / <span className="text-charcoal">{product.name}</span>
      </div>

      <section className="container-x grid gap-10 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <div className="relative aspect-[5/4] overflow-hidden bg-sand">
            <img src={product.gallery[img]} alt={`${product.name}, image ${img + 1}`} className="h-full w-full object-cover" />
            <button type="button" onClick={() => toggleSaved(product.id)} aria-pressed={isSaved} className="absolute top-4 right-4 flex items-center gap-2 bg-white/95 px-3 py-2 text-sm font-semibold text-forest shadow">
              <Heart size={16} className={isSaved ? 'fill-blush text-[#b0463a]' : ''} /> {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
          {product.gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.gallery.map((g, i) => (
                <button key={g} type="button" onClick={() => setImg(i)} aria-label={`Show image ${i + 1}`} aria-pressed={i === img} className={cn('aspect-square overflow-hidden bg-sand', i === img ? 'outline-2 outline-offset-2 outline-forest' : 'opacity-75 hover:opacity-100')}>
                  <img src={g} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="eyebrow">{categoryById[product.category].name} · {product.variety}</p>
          <h1 className="display mt-2 text-5xl text-forest sm:text-6xl">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <AvailabilityBadge value={product.availability} />
            <DemoTag>Sample data</DemoTag>
          </div>
          <p className="mt-5 text-[16px] leading-relaxed text-stone">{product.description}</p>

          <div className="mt-7 space-y-5">
            {product.colourOptions.length > 1 && <OptionGroup label="Colour" options={product.colourOptions} value={colour} onChange={setColour} />}
            <OptionGroup label="Stem length" options={product.stemLengths} value={length} onChange={setLength} render={(v) => `${v} cm`} />
            <OptionGroup label="Grade" options={product.grades} value={grade} onChange={setGrade} />
            <div>
              <p className="mb-2 text-[12px] font-semibold tracking-[0.12em] text-stone uppercase">Quantity (stems)</p>
              <div className="flex flex-wrap items-center gap-4">
                <QuantityStepper value={qty} step={product.stemsPerBunch} min={product.moq} onChange={(v) => setQty(normaliseQuantity(product, v))} label="Quantity in stems" />
                <span className="num text-sm text-stone">
                  {product.stemsPerBunch > 1 && `${formatNumber(qty / product.stemsPerBunch)} bunches · `}≈ {boxesFor(product, qty)} {boxesFor(product, qty) === 1 ? 'box' : 'boxes'}
                </span>
              </div>
              <p className="mt-2 text-xs text-stone">Ordered in bunches of {product.stemsPerBunch}. Minimum {formatNumber(product.moq)} stems.</p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-y border-line py-5">
            <div>
              <p className="text-[11px] tracking-[0.08em] text-stone uppercase">Indicative price · demo</p>
              <p className="num font-heading text-3xl font-extrabold">{formatMoney(unit, currency, { perStem: true })}<span className="text-base font-semibold text-stone"> / stem</span></p>
            </div>
            <div className="text-right">
              <p className="text-[11px] tracking-[0.08em] text-stone uppercase">Estimated line total</p>
              <p className="num font-heading text-2xl font-bold text-forest">{formatMoney(total, currency)}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-[1.4fr_1fr_1fr]">
            <Button size="lg" onClick={() => addItem({ productId: product.id, colour, length, grade, quantity: qty })}><Plus size={18} />Add to Quote</Button>
            <Button size="lg" variant="secondary" onClick={() => { setSent(false); setModal('availability') }}>Request Availability</Button>
            <Button size="lg" variant="ghost" onClick={() => { setSent(false); setModal('sales') }}><MessageCircle size={17} />Contact Sales</Button>
          </div>

          <dl className="mt-8 divide-y divide-line border-y border-line bg-white">
            {specs.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[150px_1fr] gap-4 px-4 py-3 text-[14px]">
                <dt className="text-stone">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs text-stone">
            <div className="card p-3"><Ruler size={18} className="mx-auto mb-1 text-forest" />Graded by length</div>
            <div className="card p-3"><Package size={18} className="mx-auto mb-1 text-forest" />Sleeved &amp; boxed</div>
            <div className="card p-3"><Scale size={18} className="mx-auto mb-1 text-forest" />Spec confirmed at quote</div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-16">
          <div className="container-x">
            <h2 className="display text-4xl text-forest">Related varieties</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </div>
        </section>
      )}

      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === 'availability' ? 'Request availability' : 'Contact sales'}>
        {sent ? (
          <div className="text-center">
            <p className="display text-3xl text-forest">Demo request prepared</p>
            <p className="mt-3 text-stone">This is a simulation. Nothing was sent to Fahari Flowers. In the live platform, the sales team would reply with availability for <b>{product.name}</b>, {length} cm, grade {grade}.</p>
            <Button className="mt-6" onClick={() => setModal(null)}>Close</Button>
          </div>
        ) : (
          <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); if ((e.currentTarget.elements.namedItem('email') as HTMLInputElement).value.includes('@')) setSent(true) }}>
            <p className="flex gap-2 bg-gold-100/60 p-3 text-[13px] text-gold-deep"><Info size={16} className="mt-0.5 shrink-0" />Demo form: your details stay in this browser and are not transmitted.</p>
            <p className="text-sm"><b>{product.name}</b> · {colour} · {length} cm · Grade {grade} · {formatNumber(qty)} stems</p>
            <Input label="Business email" name="email" type="email" required placeholder="you@company.com" />
            <Textarea label={modal === 'availability' ? 'Weeks or dates needed' : 'Your message'} name="message" placeholder={modal === 'availability' ? 'e.g. Weekly from week 2, 2027' : 'How can we help?'} />
            <Button type="submit">{modal === 'availability' ? 'Request availability' : 'Send message'}</Button>
          </form>
        )}
      </Modal>
    </>
  )
}
