import { ArrowRight, FileText, Heart, LogIn, Package, Plus, RotateCcw, ShoppingBasket, Truck } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ShipmentTracker } from '../../components/logistics/ShipmentTracker'
import { ProductCard } from '../../components/products/ProductCard'
import { Button, ButtonLink, DemoTag, EmptyState, Modal } from '../../components/ui'
import { useApp } from '../../context/AppContext'
import { demoBuyers } from '../../data/demoBuyer'
import { demoOrders, demoQuotations } from '../../data/demoOrders'
import { demoShipments } from '../../data/demoShipments'
import { productById } from '../../data/products'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { CurrencyCode, DemoQuotation, QuotationStatus } from '../../types'
import { cn } from '../../utils/cn'
import { CURRENCIES, formatMoney, formatNumber } from '../../utils/pricing'

const STATUS: Record<QuotationStatus | string, string> = {
  Draft: 'bg-sand text-stone', Submitted: 'bg-gold-100 text-gold-deep', 'Under review': 'bg-gold-100 text-gold-deep', Quoted: 'bg-[#e1ebf5] text-[#2f5d8a]',
  Accepted: 'bg-forest-100 text-forest', Expired: 'bg-sand text-stone', Confirmed: 'bg-forest-100 text-forest', Preparing: 'bg-gold-100 text-gold-deep', Shipped: 'bg-[#e1ebf5] text-[#2f5d8a]', Delivered: 'bg-forest-100 text-forest',
}
const Status = ({ s }: { s: string }) => <span className={cn('inline-block rounded-[2px] px-2 py-1 text-[11.5px] font-semibold whitespace-nowrap', STATUS[s])}>{s}</span>

function useQuotations() {
  const [submitted] = useLocalStorage<DemoQuotation[]>('fahari-demo-submitted', [])
  return useMemo(() => [...submitted, ...demoQuotations], [submitted])
}

const quoteTotal = (q: DemoQuotation) => q.lines.reduce((n, l) => n + l.unitPrice * l.quantity, 0)
const quoteStems = (q: DemoQuotation) => q.lines.reduce((n, l) => n + l.quantity, 0)

function Header({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><DemoTag>Sample records</DemoTag><h1 className="display mt-2 text-4xl text-forest sm:text-5xl">{title}</h1></div>
      {children}
    </div>
  )
}

// ---------------------------------------------------------------- sign in
export function SignInPage() {
  useDocumentTitle('Buyer sign in (demo)')
  const { buyerId, signIn } = useApp()
  const navigate = useNavigate()
  if (buyerId) return <Navigate to="/portal" replace />
  return (
    <section className="container-x grid max-w-5xl gap-10 py-16 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <p className="eyebrow">Buyer portal</p>
        <h1 className="display mt-3 text-5xl text-forest">Demo sign-in</h1>
        <p className="mt-4 text-stone">There is no real authentication in this MVP. Choose a fictional demo buyer to explore quotations, saved flowers, sample orders and shipment tracking.</p>
        <img src="/images/site/trolleys-bunches.jpg" alt="" className="leaf-corner mt-8 hidden aspect-[4/3] w-full object-cover lg:block" />
      </div>
      <div className="space-y-4">
        {demoBuyers.map((b) => (
          <button key={b.id} type="button" onClick={() => { signIn(b.id); navigate('/portal') }} className="card group block w-full p-6 text-left transition hover:border-forest">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-heading text-lg font-bold text-forest">{b.company}</p>
                <p className="text-sm text-stone">{b.contact} · {b.role}</p>
                <p className="mt-3 text-sm">{b.businessType} · {b.city}, {b.country}</p>
                <p className="mt-1 font-mono text-[12px] text-stone">Preferred: {b.preferredAirport} · {b.preferredCurrency}</p>
              </div>
              <span className="flex items-center gap-1.5 bg-forest px-3 py-2 text-sm font-bold text-ivory"><LogIn size={16} />Enter</span>
            </div>
          </button>
        ))}
        <p className="text-[13px] text-stone">Demo buyers are fictional companies. Signing in only stores the chosen profile in this browser.</p>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------- overview
export function OverviewPage() {
  useDocumentTitle('Buyer portal')
  const { buyerId, itemCount, saved } = useApp()
  const buyer = demoBuyers.find((b) => b.id === buyerId)!
  const quotes = useQuotations()
  const pending = quotes.filter((q) => ['Submitted', 'Under review', 'Quoted'].includes(q.status)).length
  const inTransit = demoShipments.find((s) => s.currentStage !== 'Arrived at Destination')
  const stats = [
    { l: 'Total quotations', v: quotes.length, to: '/portal/quotations' },
    { l: 'Pending quotations', v: pending, to: '/portal/quotations' },
    { l: 'Sample confirmed orders', v: demoOrders.length, to: '/portal/orders' },
    { l: 'Saved flowers', v: saved.length, to: '/portal/saved' },
  ]
  const activity = [
    ...quotes.slice(0, 3).map((q) => ({ at: q.createdAt, text: `Quotation ${q.id} · ${q.status}`, to: '/portal/quotations' })),
    ...demoOrders.slice(0, 2).map((o) => ({ at: o.placedAt, text: `Order ${o.id} · ${o.status}`, to: '/portal/orders' })),
  ].sort((a, b) => b.at.localeCompare(a.at))

  return (
    <>
      <Header title={`Welcome, ${buyer.contact.split(' ')[0]}`} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.l} to={s.to} className="card p-5 transition hover:border-forest">
            <p className="text-[13px] text-stone">{s.l}</p>
            <p className="num mt-1 font-heading text-4xl font-extrabold text-forest">{s.v}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <div className="card p-6">
          <div className="flex items-center justify-between"><h2 className="font-heading font-bold text-forest">Shipment in progress</h2>{inTransit && <Link to={`/portal/shipments/${inTransit.id}`} className="text-sm font-semibold text-forest underline">Details</Link>}</div>
          {inTransit ? <div className="mt-5"><ShipmentTracker stage={inTransit.currentStage} compact /></div> : <p className="mt-4 text-stone">No active shipments.</p>}
        </div>
        <div className="card p-6">
          <h2 className="font-heading font-bold text-forest">Recent activity</h2>
          <ul className="mt-4 divide-y divide-line">
            {activity.map((a) => (
              <li key={a.text} className="flex items-center justify-between gap-3 py-3 text-[14px]">
                <Link to={a.to} className="hover:underline">{a.text}</Link>
                <span className="num shrink-0 text-xs text-stone">{a.at}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-6 card p-6">
        <h2 className="font-heading font-bold text-forest">Quick actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <ButtonLink to="/flowers"><Plus size={16} />New quotation</ButtonLink>
          <ButtonLink to="/quote" variant="secondary"><ShoppingBasket size={16} />Open basket ({itemCount})</ButtonLink>
          <ButtonLink to="/portal/shipments" variant="secondary"><Truck size={16} />Track shipments</ButtonLink>
          <ButtonLink to="/portal/saved" variant="ghost"><Heart size={16} />Saved flowers</ButtonLink>
        </div>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- quotations
export function QuotationsPage() {
  useDocumentTitle('My quotations')
  const quotes = useQuotations()
  const { currency, addItem } = useApp()
  const [open, setOpen] = useState<DemoQuotation | null>(null)
  return (
    <>
      <Header title="My quotations"><ButtonLink to="/flowers" size="sm"><Plus size={15} />New quotation</ButtonLink></Header>
      <div className="card overflow-x-auto">
        <table className="num w-full min-w-[680px] text-[14px]">
          <thead><tr className="border-b border-line text-left text-[11px] tracking-[0.1em] text-stone uppercase"><th className="px-4 py-3">Reference</th><th className="px-4">Title</th><th className="px-4">Destination</th><th className="px-4 text-right">Stems</th><th className="px-4 text-right">Value</th><th className="px-4">Status</th><th /></tr></thead>
          <tbody>
            {quotes.map((q) => (
              <tr key={q.id} className="border-b border-sand hover:bg-ivory">
                <td className="px-4 py-3 font-mono text-[12.5px]">{q.id}<br /><span className="text-stone">{q.createdAt}</span></td>
                <td className="px-4 font-semibold">{q.title}</td>
                <td className="px-4 text-stone">{q.destination}</td>
                <td className="px-4 text-right">{formatNumber(quoteStems(q))}</td>
                <td className="px-4 text-right font-semibold">{formatMoney(quoteTotal(q), currency)}</td>
                <td className="px-4"><Status s={q.status} /></td>
                <td className="px-4 text-right"><button type="button" onClick={() => setOpen(q)} className="text-sm font-semibold text-forest underline underline-offset-2">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-stone">Values shown in {currency} using fixed demo rates. Requests you prepare in the quote builder appear here as “Submitted” (stored in this browser only).</p>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? `Quotation ${open.id}` : ''} wide>
        {open && (
          <div>
            <div className="flex flex-wrap items-center gap-3"><Status s={open.status} /><DemoTag>Sample record</DemoTag></div>
            <p className="display mt-3 text-3xl text-forest">{open.title}</p>
            <p className="mt-1 text-sm text-stone">Created {open.createdAt} · Delivery {open.deliveryDate} · {open.destination}</p>
            <div className="mt-5 overflow-x-auto">
              <table className="num w-full min-w-[520px] text-[13.5px]">
                <thead><tr className="border-b border-line text-left text-[11px] tracking-[0.1em] text-stone uppercase"><th className="py-2">Product</th><th>Spec</th><th className="text-right">Stems</th><th className="text-right">Unit</th><th className="text-right">Amount</th></tr></thead>
                <tbody>
                  {open.lines.map((l, i) => (
                    <tr key={i} className="border-b border-sand">
                      <td className="py-2.5 font-semibold">{productById[l.productId]?.name ?? l.productId}</td>
                      <td className="text-stone">{l.colour} · {l.length} cm · {l.grade}</td>
                      <td className="text-right">{formatNumber(l.quantity)}</td>
                      <td className="text-right">{formatMoney(l.unitPrice, currency, { perStem: true })}</td>
                      <td className="text-right font-semibold">{formatMoney(l.unitPrice * l.quantity, currency)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot><tr><td colSpan={4} className="pt-3 text-right font-semibold">Total</td><td className="pt-3 text-right font-heading text-lg font-extrabold">{formatMoney(quoteTotal(open), currency)}</td></tr></tfoot>
              </table>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => { open.lines.forEach((l) => productById[l.productId] && addItem({ productId: l.productId, colour: l.colour, length: l.length, grade: l.grade, quantity: l.quantity })); setOpen(null) }}><RotateCcw size={16} />Reorder into basket</Button>
              <Button variant="secondary" onClick={() => window.print()}><FileText size={16} />Print</Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

// ---------------------------------------------------------------- saved
export function SavedPage() {
  useDocumentTitle('Saved flowers')
  const { saved } = useApp()
  const items = saved.map((id) => productById[id]).filter(Boolean)
  return (
    <>
      <Header title="Saved flowers" />
      {items.length === 0 ? (
        <EmptyState icon={<Heart size={24} />} title="No saved flowers yet" action={<ButtonLink to="/flowers">Explore flowers</ButtonLink>}>Tap the heart on any product to save it here for later.</EmptyState>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </>
  )
}

// ---------------------------------------------------------------- orders
export function OrdersPage() {
  useDocumentTitle('Recent orders')
  const { currency } = useApp()
  return (
    <>
      <Header title="Recent orders" />
      <div className="grid gap-4">
        {demoOrders.map((o) => (
          <div key={o.id} className="card grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3"><p className="font-mono text-[13px]">{o.id}</p><Status s={o.status} /></div>
              <p className="num mt-2 text-[14px] text-stone">Placed {o.placedAt} · {o.destination} · {formatNumber(o.stems)} stems · {o.boxes} boxes · from quotation {o.quotationId}</p>
            </div>
            <div className="flex items-center gap-4 sm:justify-end">
              <p className="num font-heading text-xl font-extrabold">{formatMoney(o.value, currency)}</p>
              {o.shipmentId && <ButtonLink to={`/portal/shipments/${o.shipmentId}`} size="sm" variant="secondary"><Truck size={15} />Track</ButtonLink>}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-stone">Sample orders for demonstration. No real orders are placed through this MVP.</p>
    </>
  )
}

// ---------------------------------------------------------------- shipments
export function ShipmentsPage() {
  useDocumentTitle('Shipment tracking')
  return (
    <>
      <Header title="Shipment tracking" />
      <div className="grid gap-4">
        {demoShipments.map((s) => (
          <Link key={s.id} to={`/portal/shipments/${s.id}`} className="card group flex flex-wrap items-center justify-between gap-4 p-5 hover:border-forest">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-100 text-forest"><Package size={20} /></span>
              <div><p className="font-mono text-[13px]">{s.id}</p><p className="font-heading font-bold text-forest">{s.airport} · {s.boxes} boxes</p></div>
            </div>
            <div className="flex items-center gap-3"><Status s={s.currentStage === 'Arrived at Destination' ? 'Delivered' : 'Preparing'} /><span className="text-sm text-stone">{s.currentStage}</span><ArrowRight size={18} className="text-forest transition group-hover:translate-x-1" /></div>
          </Link>
        ))}
      </div>
    </>
  )
}

export function ShipmentDetailPage() {
  const { id } = useParams()
  const s = demoShipments.find((x) => x.id === id)
  useDocumentTitle(s ? `Shipment ${s.id}` : 'Shipment')
  if (!s) return <EmptyState icon={<Truck size={24} />} title="Shipment not found" action={<ButtonLink to="/portal/shipments">All shipments</ButtonLink>} />
  return (
    <>
      <Link to="/portal/shipments" className="text-sm font-semibold text-forest underline">← All shipments</Link>
      <div className="card mt-4 p-6 sm:p-8"><ShipmentTracker shipment={s} /></div>
      <div className="card mt-6 p-6">
        <h2 className="font-heading font-bold text-forest">Event log (sample)</h2>
        <ol className="mt-4 divide-y divide-line">
          {[...s.events].reverse().map((e) => (
            <li key={e.stage} className="grid gap-1 py-3 text-[14px] sm:grid-cols-[150px_200px_1fr]">
              <span className="num font-mono text-[12.5px] text-stone">{e.at}</span>
              <span className="font-semibold">{e.stage}</span>
              <span className="text-stone">{e.note}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- profile & preferences
export function ProfilePage() {
  useDocumentTitle('Company profile')
  const { buyerId } = useApp()
  const b = demoBuyers.find((x) => x.id === buyerId)!
  const rows: [string, string][] = [['Company', b.company], ['Contact', b.contact], ['Role', b.role], ['Business type', b.businessType], ['City / country', `${b.city}, ${b.country}`], ['Email', b.email], ['Phone', b.phone], ['Preferred airport', b.preferredAirport], ['Preferred currency', b.preferredCurrency]]
  return (
    <>
      <Header title="Company profile" />
      <dl className="card divide-y divide-line">
        {rows.map(([k, v]) => <div key={k} className="grid gap-1 px-5 py-3.5 text-[14px] sm:grid-cols-[200px_1fr]"><dt className="text-stone">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
      </dl>
      <p className="mt-3 text-xs text-stone">Fictional demo profile. Editing is disabled because there is no backend.</p>
    </>
  )
}

export function PreferencesPage() {
  useDocumentTitle('Preferences')
  const { currency, setCurrency, clearQuote, notify } = useApp()
  const [prefs, setPrefs] = useLocalStorage('fahari-demo-prefs', { availabilityEmails: true, shipmentAlerts: true, whatsapp: false })
  const [, setSubmitted] = useLocalStorage<DemoQuotation[]>('fahari-demo-submitted', [])
  const toggles: [keyof typeof prefs, string][] = [['availabilityEmails', 'Weekly availability emails'], ['shipmentAlerts', 'Shipment status alerts'], ['whatsapp', 'WhatsApp notifications']]
  return (
    <>
      <Header title="Preferences" />
      <div className="card p-6">
        <h2 className="font-heading font-bold text-forest">Display currency</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {CURRENCIES.map((c) => (
            <button key={c.code} type="button" aria-pressed={currency === c.code} onClick={() => setCurrency(c.code as CurrencyCode)} className={cn('border-[1.5px] px-4 py-2 text-sm font-semibold', currency === c.code ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest')}>{c.code} · {c.label}</button>
          ))}
        </div>
      </div>
      <div className="card mt-4 p-6">
        <h2 className="font-heading font-bold text-forest">Notifications (demo)</h2>
        <div className="mt-3 divide-y divide-line">
          {toggles.map(([k, l]) => (
            <label key={k} className="flex cursor-pointer items-center justify-between py-3 text-[15px]">
              {l}
              <input type="checkbox" className="peer sr-only" checked={prefs[k]} onChange={() => setPrefs({ ...prefs, [k]: !prefs[k] })} />
              <span className={cn('relative h-6 w-11 rounded-full transition peer-focus-visible:outline-2 peer-focus-visible:outline-gold', prefs[k] ? 'bg-forest' : 'bg-line')}>
                <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition', prefs[k] ? 'left-[22px]' : 'left-0.5')} />
              </span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-stone">Saved in this browser only. No messages are sent.</p>
      </div>
      <div className="card mt-4 p-6">
        <h2 className="font-heading font-bold text-forest">Reset demo data</h2>
        <p className="mt-1 text-sm text-stone">Clears your basket and the demo quotation requests stored in this browser.</p>
        <Button variant="secondary" className="mt-4" onClick={() => { clearQuote(); setSubmitted([]); notify('Demo data reset') }}><RotateCcw size={16} />Reset</Button>
      </div>
    </>
  )
}
