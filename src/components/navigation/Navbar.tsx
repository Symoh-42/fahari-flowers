import { Menu, ShoppingBasket, User, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { mainNav } from '../../data/site'
import { cn } from '../../utils/cn'
import { buttonClass, Logo } from '../ui'

export function AnnouncementBar() {
  return (
    <div className="no-print bg-forest-900 text-[12.5px] text-[#d8e0da]">
      <div className="container-x flex items-center justify-center gap-3 py-2 text-center">
        <span>
          <span className="font-semibold text-ivory">Fahari Flowers</span> · Kenyan flower sourcing &amp; export marketplace
          <span className="hidden sm:inline"> · Valentine’s 2027 programmes open for enquiries</span>
        </span>
        <span className="rounded-[2px] border border-gold/50 px-1.5 text-[10px] font-semibold tracking-[0.14em] text-gold uppercase">Demo</span>
      </div>
    </div>
  )
}

export function Navbar() {
  const { itemCount, buyerId } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuTop, setMenuTop] = useState(72)
  const headerRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const toggleMenu = () => {
    setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 72)
    setOpen((o) => !o)
  }

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
    <header ref={headerRef} className={cn('no-print sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow', scrolled ? 'border-line shadow-[0_6px_24px_-12px_rgba(23,58,44,.25)]' : 'border-sand')}>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="Fahari Flowers home" className="shrink-0">
          <Logo className="h-9 w-auto sm:h-10" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {mainNav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                cn('relative py-1 font-heading text-[14px] font-semibold transition-colors hover:text-forest', isActive ? 'text-forest after:absolute after:inset-x-0 after:-bottom-[25px] after:h-[2px] after:bg-gold' : 'text-charcoal/80')
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <Link to={buyerId ? '/portal' : '/portal/sign-in'} className="hidden items-center gap-2 px-2 py-2 font-heading text-[13px] font-semibold text-charcoal/80 hover:text-forest md:inline-flex">
            <User size={18} />
            {buyerId ? 'Buyer portal' : 'Sign in'}
          </Link>
          <Link to="/quote" className="relative p-2.5 text-forest hover:bg-sand" aria-label={`Quotation basket, ${itemCount} items`}>
            <ShoppingBasket size={22} />
            {itemCount > 0 && <span className="num absolute top-0.5 right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-forest">{itemCount}</span>}
          </Link>
          <Link to="/quote" className={buttonClass({ size: 'sm', className: 'max-sm:hidden' })}>
            Request a Quote
          </Link>
          <button type="button" className="p-2.5 text-forest xl:hidden" onClick={toggleMenu} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

    </header>
      {open && (
        <div id="mobile-menu" className="no-print fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-ivory xl:hidden" style={{ top: menuTop }}>
          <nav aria-label="Mobile" className="container-x flex flex-col py-6">
            <NavLink to="/" end className={({ isActive }) => cn('border-b border-line py-4 font-display text-3xl font-semibold', isActive ? 'text-forest' : 'text-charcoal')}>
              Home
            </NavLink>
            {mainNav.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => cn('border-b border-line py-4 font-display text-3xl font-semibold', isActive ? 'text-forest' : 'text-charcoal')}>
                {n.label}
              </NavLink>
            ))}
            <div className="mt-8 grid gap-3">
              <Link to="/quote" className={buttonClass({ size: 'lg' })}>
                Request a Quote {itemCount > 0 && `(${itemCount})`}
              </Link>
              <Link to={buyerId ? '/portal' : '/portal/sign-in'} className={buttonClass({ size: 'lg', variant: 'secondary' })}>
                {buyerId ? 'Buyer portal' : 'Buyer sign in (demo)'}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
