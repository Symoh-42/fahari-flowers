import { CircleCheck, Info, ShoppingBasket } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { formatMoney } from '../../utils/pricing'
import { Footer } from '../footer/Footer'
import { AnnouncementBar, Navbar } from '../navigation/Navbar'
import { buttonClass, Modal } from '../ui'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

function Toaster() {
  const { toasts } = useApp()
  return (
    <div className="no-print pointer-events-none fixed right-4 bottom-24 z-50 flex flex-col gap-2 sm:bottom-6" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto flex items-center gap-3 bg-forest px-4 py-3 text-sm text-ivory shadow-xl">
          <CircleCheck size={18} className="text-gold" />
          {t.message}
          <Link to="/quote" className="ml-2 font-semibold text-gold underline-offset-2 hover:underline">
            View quote
          </Link>
        </div>
      ))}
    </div>
  )
}

function DemoIndicator() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="About this demo" title="Frontend demo · sample data" className="no-print fixed bottom-3 left-3 z-40 hidden items-center gap-1.5 rounded-full border border-gold/60 bg-ivory/95 px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-gold-deep uppercase shadow-md backdrop-blur hover:bg-white sm:flex">
        <Info size={13} /> Demo
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="About this demo">
        <div className="space-y-3 text-[15px] leading-relaxed text-charcoal">
          <p>This is a <b>frontend MVP demonstration</b> of the proposed Fahari Flowers marketplace. There is no backend, database, payment processing, authentication or live tracking.</p>
          <p>All products, prices, availability, quotations, orders, shipments and buyer accounts are <b>illustrative sample data</b>. Forms validate in the browser but nothing is transmitted to Fahari Flowers.</p>
          <p>Your quotation basket, saved flowers, currency and demo sign-in are stored only in this browser’s localStorage.</p>
          <p className="text-sm text-stone">Exchange rates used for currency display are fixed demo values, not live rates.</p>
        </div>
      </Modal>
    </>
  )
}

function MobileQuoteBar() {
  const { itemCount, subtotalUSD, currency } = useApp()
  const { pathname } = useLocation()
  if (!itemCount || pathname.startsWith('/quote') || pathname.startsWith('/portal')) return null
  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 backdrop-blur sm:hidden">
      <Link to="/quote" className={buttonClass({ size: 'md', className: 'w-full' })}>
        <ShoppingBasket size={18} /> Quote · {itemCount} {itemCount === 1 ? 'item' : 'items'} · {formatMoney(subtotalUSD, currency)}
      </Link>
    </div>
  )
}

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only z-50 bg-gold px-4 py-2 text-forest focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Skip to content
      </a>
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
      <DemoIndicator />
      <MobileQuoteBar />
    </div>
  )
}
