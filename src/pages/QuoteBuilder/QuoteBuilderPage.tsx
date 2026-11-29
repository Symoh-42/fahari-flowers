import { CircleCheck, FileText, Info, Printer, ShoppingBasket, Trash } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { QuoteRequestForm, type QuoteRequest } from '../../components/quote/QuoteRequestForm'
import { Button, ButtonLink, DemoTag, EmptyState, Logo, Modal, QuantityStepper, Select, Textarea } from '../../components/ui'
import { useApp } from '../../context/AppContext'
import { demoBuyers } from '../../data/demoBuyer'
import { productById } from '../../data/products'
import { company, destinations } from '../../data/site'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { Colour, CurrencyCode, DemoQuotation, Grade, PackagingPreference, QuoteItem } from '../../types'
import { boxesFor, CURRENCIES, DEMO_RATES, formatMoney, formatNumber, unitPriceUSD } from '../../utils/pricing'

const PACKAGING: PackagingPreference[] = ['Standard boxes', 'Sleeved bunches', 'Retail-ready', 'Discuss with sales']

function LineItem({ item }: { item: QuoteItem }) {
  const { updateItem, removeItem, currency } = useApp()
  const p = productById[item.productId]
  const unit = unitPriceUSD(p, item.length, item.grade)
  const sel = 'h-9 border border-line bg-white px-2 text-[13px] font-semibold focus:border-forest focus:outline-none'
  return (
    <li className="grid gap-4 border-b border-line py-5 sm:grid-cols-[96px_1fr]">
      <Link to={`/flowers/${p.slug}`} className="hidden aspect-square overflow-hidden bg-sand sm:block">
        <img src={p.image} alt="" className="h-full w-full object-cover" />
      </Link>
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link to={`/flowers/${p.slug}`} className="font-display text-2xl leading-tight font-semibold text-forest hover:underline">{p.name}</Link>
            <p className="font-mono text-[12px] text-stone">{p.variety} · {p.stemsPerBunch > 1 ? `${p.stemsPerBunch} stems/bunch` : 'per stem'} · MOQ {formatNumber(p.moq)}</p>
          </div>
          <button type="button" onClick={() => removeItem(item.key)} className="p-1.5 text-stone hover:text-[#b3261e]" aria-label={`Remove ${p.name}`}><Trash size={18} /></button>
        </div>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          {p.colourOptions.length > 1 && (
            <label className="text-[11px] font-semibold tracking-wide text-stone uppercase">Colour<br />
              <select className={sel} value={item.colour} onChange={(e) => updateItem(item.key, { colour: e.target.value as Colour })}>{p.colourOptions.map((c) => <option key={c}>{c}</option>)}</select>
            </label>
          )}
          <label className="text-[11px] font-semibold tracking-wide text-stone uppercase">Length<br />
            <select className={sel} value={item.length} onChange={(e) => updateItem(item.key, { length: Number(e.target.value) })}>{p.stemLengths.map((l) => <option key={l} value={l}>{l} cm</option>)}</select>
          </label>
          <label className="text-[11px] font-semibold tracking-wide text-stone uppercase">Grade<br />
            <select className={sel} value={item.grade} onChange={(e) => updateItem(item.key, { grade: e.target.value as Grade })}>{p.grades.map((g) => <option key={g}>{g}</option>)}</select>
          </label>
          <div className="text-[11px] font-semibold tracking-wide text-stone uppercase">Stems<br />
            <QuantityStepper size="sm" value={item.quantity} step={p.stemsPerBunch} min={p.moq} onChange={(v) => updateItem(item.key, { quantity: v })} label={`${p.name} stems`} />
          </div>
          <div className="ml-auto text-right">
            <p className="num text-[12px] text-stone">{formatMoney(unit, currency, { perStem: true })} × {formatNumber(item.quantity)} · ≈{boxesFor(p, item.quantity)} box{boxesFor(p, item.quantity) > 1 ? 'es' : ''}</p>
            <p className="num font-heading text-lg font-extrabold">{formatMoney(unit * item.quantity, currency)}</p>
          </div>
        </div>
      </div>
    </li>
  )
}

function Summary({ request, reference, currency }: { request: QuoteRequest; reference: string; currency: CurrencyCode }) {
  const { items, subtotalUSD, meta } = useApp()
  return (
    <div className="card p-6 sm:p-8 print:border-0 print:p-0">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
        <Logo className="h-10" />
        <div className="text-right">
          <p className="font-heading text-xl font-extrabold text-forest">Quotation request summary</p>
          <p className="num font-mono text-[13px] text-stone">{reference} · {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
          <DemoTag className="mt-2">Demo · not transmitted · not a commercial offer</DemoTag>
        </div>
      </div>
      <div className="grid gap-4 border-b border-line py-5 text-[14px] sm:grid-cols-3">
        <div><p className="eyebrow">Buyer</p><p className="mt-1 font-semibold">{request.company}</p><p>{request.contact}</p><p className="text-stone">{request.email} · {request.phone}</p></div>
        <div><p className="eyebrow">Delivery</p><p className="mt-1 font-semibold">{request.destination}, {request.country}</p><p>Preferred date: {request.deliveryDate}</p><p className="text-stone">Packaging: {meta.packaging}</p></div>
        <div><p className="eyebrow">Currency</p><p className="mt-1 font-semibold">{currency}</p><p className="text-stone">Demo rate: 1 USD = {DEMO_RATES[currency]} {currency}</p></div>
      </div>
      <div className="overflow-x-auto">
        <table className="num w-full min-w-[560px] text-[13.5px]">
          <thead><tr className="border-b border-line text-left text-[11px] tracking-[0.1em] text-stone uppercase"><th className="py-3 pr-3">Product</th><th className="pr-3">Spec</th><th className="pr-3 text-right">Stems</th><th className="pr-3 text-right">Unit</th><th className="text-right">Amount</th></tr></thead>
          <tbody>
            {items.map((i) => {
              const p = productById[i.productId]
              const u = unitPriceUSD(p, i.length, i.grade)
              return (
                <tr key={i.key} className="border-b border-sand">
                  <td className="py-3 pr-3 font-semibold">{p.name}</td>
                  <td className="pr-3 text-stone">{i.colour} · {i.length} cm · {i.grade}</td>
                  <td className="pr-3 text-right">{formatNumber(i.quantity)}</td>
                  <td className="pr-3 text-right">{formatMoney(u, currency, { perStem: true })}</td>
                  <td className="text-right font-semibold">{formatMoney(u * i.quantity, currency)}</td>
                </tr>
              )
            })}
          </tbody>
          <tfoot><tr><td colSpan={4} className="pt-4 text-right font-semibold">Estimated subtotal</td><td className="pt-4 text-right font-heading text-lg font-extrabold">{formatMoney(subtotalUSD, currency)}</td></tr></tfoot>
        </table>
      </div>
      {(request.requirements || meta.instructions) && <p className="mt-5 text-[14px]"><b>Notes:</b> {[meta.instructions, request.requirements].filter(Boolean).join(' · ')}</p>}
      <p className="mt-6 border-t border-line pt-4 text-[12px] leading-relaxed text-stone">Illustrative summary generated by the Fahari Flowers frontend demo. Prices are indicative sample values excluding freight, duties and taxes. Availability is not confirmed. {company.name} · {company.email} · {company.phone}</p>
    </div>
  )
}

export default function QuoteBuilderPage() {
  useDocumentTitle('Quote builder')
  const { items, itemCount, stemCount, subtotalUSD, meta, setMeta, currency, setCurrency, clearQuote, buyerId } = useApp()
  const [, setSubmitted] = useLocalStorage<DemoQuotation[]>('fahari-demo-submitted', [])
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState<{ request: QuoteRequest; reference: string } | null>(null)
  const buyer = demoBuyers.find((b) => b.id === buyerId)
  const boxes = items.reduce((n, i) => n + boxesFor(productById[i.productId], i.quantity), 0)

  const submit = (request: QuoteRequest) => {
    const reference = `DEMO-Q-${Date.now().toString().slice(-6)}`
    setSubmitted((s) => [
      {
        id: reference, createdAt: new Date().toISOString().slice(0, 10), title: `Demo request · ${itemCount} varieties`, status: 'Submitted', destination: `${request.destination} · ${request.country}`, deliveryDate: request.deliveryDate, currency,
        lines: items.map((i) => ({ productId: i.productId, colour: i.colour, length: i.length, grade: i.grade, quantity: i.quantity, unitPrice: unitPriceUSD(productById[i.productId], i.length, i.grade) })),
      },
      ...s,
    ])
    setOpen(false)
    setDone({ request, reference })
    window.scrollTo({ top: 0 })
  }

  if (done)
    return (
      <section className="container-x max-w-4xl py-12">
        <div className="no-print mb-8 flex gap-4 border-l-4 border-gold bg-white p-6">
          <CircleCheck size={28} className="shrink-0 text-forest" />
          <div>
            <h1 className="display text-4xl text-forest">Your demo quotation request has been prepared.</h1>
            <p className="mt-2 text-stone">This action is <b>simulated</b>. No request has been transmitted to Fahari Flowers, and this is not a real order or commercial offer. You can print the summary or save it as a PDF from the print dialog.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button onClick={() => window.print()}><Printer size={17} />Print / save as PDF</Button>
              <ButtonLink to={buyerId ? '/portal/quotations' : '/portal/sign-in'} variant="secondary">View in buyer portal (demo)</ButtonLink>
              <Button variant="ghost" onClick={() => { clearQuote(); setDone(null) }}>Start a new quote</Button>
            </div>
          </div>
        </div>
        <Summary request={done.request} reference={done.reference} currency={currency} />
      </section>
    )

  return (
    <>
      <section className="border-b border-sand bg-white">
        <div className="container-x py-12">
          <div className="flex items-center gap-3"><p className="eyebrow">Wholesale quote builder</p><DemoTag /></div>
          <h1 className="display mt-3 text-5xl text-forest sm:text-6xl">Your quotation</h1>
          <p className="mt-3 max-w-2xl text-stone">Combine varieties, colours, lengths and grades in one request. Your basket is saved in this browser.</p>
        </div>
      </section>

      {itemCount === 0 ? (
        <div className="container-x py-16">
          <EmptyState icon={<ShoppingBasket size={24} />} title="Your quotation basket is empty" action={<ButtonLink to="/flowers">Explore flowers</ButtonLink>}>
            Add flowers from the marketplace to build a mixed-variety wholesale quotation.
          </EmptyState>
        </div>
      ) : (
        <div className="container-x grid gap-10 py-10 lg:grid-cols-[1fr_380px]">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-forest">{itemCount} {itemCount === 1 ? 'line' : 'lines'}</h2>
              <button type="button" onClick={() => window.confirm('Remove all items from your quotation?') && clearQuote()} className="text-[13px] text-stone underline underline-offset-2 hover:text-[#b3261e]">Clear quotation</button>
            </div>
            <ul className="border-t border-line">{items.map((i) => <LineItem key={i.key} item={i} />)}</ul>

            <div className="mt-10">
              <h2 className="font-heading text-lg font-bold text-forest">Delivery preferences</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Select label="Preferred destination country" options={destinations} placeholder="Select country" value={meta.destinationCountry} onChange={(e) => setMeta({ destinationCountry: e.target.value })} />
                <div>
                  <label htmlFor="ddate" className="mb-1.5 block text-[13px] font-semibold">Preferred delivery date</label>
                  <input id="ddate" type="date" min={new Date().toISOString().slice(0, 10)} value={meta.deliveryDate} onChange={(e) => setMeta({ deliveryDate: e.target.value })} className="w-full border border-line bg-white px-3.5 py-2.5 text-[15px] focus:border-forest focus:outline-none" />
                </div>
                <Select label="Packaging preference" options={PACKAGING} value={meta.packaging} onChange={(e) => setMeta({ packaging: e.target.value as PackagingPreference })} />
                <Select label="Currency" options={CURRENCIES.map((c) => c.code)} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)} hint="Fixed demo exchange rates" />
                <Textarea label="Additional instructions" className="sm:col-span-2" value={meta.instructions} onChange={(e) => setMeta({ instructions: e.target.value })} placeholder="Labels, sleeves, box mix, standing-order frequency…" />
              </div>
            </div>
          </div>

          <aside>
            <div className="card sticky top-24 p-6">
              <h2 className="font-heading text-lg font-bold text-forest">Order summary</h2>
              <dl className="num mt-4 space-y-2.5 text-[14px]">
                <div className="flex justify-between"><dt className="text-stone">Varieties</dt><dd className="font-semibold">{itemCount}</dd></div>
                <div className="flex justify-between"><dt className="text-stone">Total stems</dt><dd className="font-semibold">{formatNumber(stemCount)}</dd></div>
                <div className="flex justify-between"><dt className="text-stone">Estimated boxes</dt><dd className="font-semibold">≈ {boxes}</dd></div>
                <div className="flex justify-between"><dt className="text-stone">Destination</dt><dd className="font-semibold">{meta.destinationCountry || '—'}</dd></div>
                <div className="flex justify-between"><dt className="text-stone">Delivery date</dt><dd className="font-semibold">{meta.deliveryDate || '—'}</dd></div>
              </dl>
              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="text-sm text-stone">Currency</span>
                <div className="flex border border-line" role="group" aria-label="Currency">
                  {CURRENCIES.map((c) => (
                    <button key={c.code} type="button" aria-pressed={currency === c.code} onClick={() => setCurrency(c.code)} className={`px-2.5 py-1.5 text-[12px] font-semibold ${currency === c.code ? 'bg-forest text-ivory' : 'bg-white hover:bg-sand'}`}>{c.code}</button>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex items-end justify-between border-t border-line pt-5">
                <span className="text-sm text-stone">Estimated subtotal</span>
                <span className="num font-heading text-2xl font-extrabold">{formatMoney(subtotalUSD, currency)}</span>
              </div>
              <p className="mt-2 flex gap-1.5 text-[12px] text-stone"><Info size={14} className="mt-0.5 shrink-0" />Indicative demo prices excluding freight, duties and taxes.</p>
              <Button size="lg" className="mt-5 w-full" onClick={() => setOpen(true)}><FileText size={18} />Request Quotation</Button>
              <ButtonLink to="/flowers" variant="ghost" className="mt-2 w-full">Continue exploring</ButtonLink>
            </div>
          </aside>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Quotation request" wide>
        <QuoteRequestForm
          onSubmit={submit}
          defaults={{
            company: buyer?.company ?? '', contact: buyer?.contact ?? '', email: buyer?.email ?? '', phone: buyer?.phone ?? '',
            country: meta.destinationCountry || buyer?.country || '', destination: buyer?.preferredAirport ?? '', deliveryDate: meta.deliveryDate, requirements: meta.instructions,
          }}
        />
      </Modal>
    </>
  )
}
