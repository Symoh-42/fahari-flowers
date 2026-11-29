import { ArrowRight, ChevronDown, Menu, ShoppingBasket, User, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { mainNav, type NavItem } from '../../data/site'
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

const linkCls = (active: boolean) =>
  cn('relative py-1 font-heading text-[13.5px] font-semibold whitespace-nowrap transition-colors hover:text-forest', active ? 'text-forest after:absolute after:inset-x-0 after:-bottom-[25px] after:h-[2px] after:bg-gold' : 'text-charcoal/80')

function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const active = pathname.startsWith(item.to)

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} aria-haspopup="true" aria-controls="nav-experiences" onClick={(e) => (e.detail === 0 ? setOpen((o) => !o) : navigate(item.to))} title="Hover for sections, click for the overview" className={cn(linkCls(active), 'flex items-center gap-1')}>
        {item.label}
        <ChevronDown size={15} className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div id="nav-experiences" className="absolute top-full left-1/2 z-50 w-[560px] -translate-x-1/2 pt-[25px]">
          <div className="grid grid-cols-[1fr_190px] overflow-hidden border border-line bg-white shadow-[0_24px_50px_-24px_rgba(23,58,44,.35)]">
            <ul className="p-3">
              {item.children?.map((c) => (
                <li key={c.to}>
                  <NavLink to={c.to} className={({ isActive }) => cn('group block px-4 py-3 transition-colors hover:bg-ivory', isActive && 'bg-ivory')}>
                    <span className="flex items-center gap-2 font-heading text-[15px] font-bold text-forest">{c.label}<ArrowRight size={14} className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" /></span>
                    <span className="mt-0.5 block text-[13px] text-stone">{c.description}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to={item.to} className="group relative flex flex-col justify-end overflow-hidden bg-forest p-5 text-ivory">
              <img src="/images/site/greenhouse-rows.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-700 group-hover:scale-105" />
              <span className="relative text-[10px] font-semibold tracking-[0.16em] text-gold uppercase">Overview</span>
              <span className="relative mt-1 font-display text-2xl leading-tight">Connecting People, Farms &amp; Flowers</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export function Navbar() {
  const { itemCount, buyerId } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuTop, setMenuTop] = useState(72)
  const [expanded, setExpanded] = useState<string | null>(null)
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

  const mobileLink = ({ isActive }: { isActive: boolean }) => cn('block border-b border-line py-4 font-display text-3xl font-semibold', isActive ? 'text-forest' : 'text-charcoal')

  return (
    <>
      <header ref={headerRef} className={cn('no-print sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow', scrolled ? 'border-line shadow-[0_6px_24px_-12px_rgba(23,58,44,.25)]' : 'border-sand')}>
        <div className="container-x flex h-[72px] items-center justify-between gap-5">
          <Link to="/" aria-label="Fahari Flowers home" className="shrink-0">
            <Logo className="h-9 w-auto sm:h-10" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-5 xl:flex">
            {mainNav.map((n) => (n.children ? <NavDropdown key={n.to} item={n} /> : <NavLink key={n.to} to={n.to} className={({ isActive }) => linkCls(isActive)}>{n.label}</NavLink>))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <Link to={buyerId ? '/portal' : '/portal/sign-in'} className="hidden items-center gap-2 px-2 py-2 font-heading text-[13px] font-semibold whitespace-nowrap text-charcoal/80 hover:text-forest md:inline-flex xl:hidden 2xl:inline-flex">
              <User size={18} />
              {buyerId ? 'Buyer portal' : 'Sign in'}
            </Link>
            <Link to={buyerId ? '/portal' : '/portal/sign-in'} className="hidden p-2.5 text-forest hover:bg-sand xl:inline-flex 2xl:hidden" aria-label={buyerId ? 'Buyer portal' : 'Buyer sign in (demo)'} title={buyerId ? 'Buyer portal' : 'Sign in'}>
              <User size={21} />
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
            <NavLink to="/" end className={mobileLink}>Home</NavLink>
            {mainNav.map((n) =>
              n.children ? (
                <div key={n.to} className="border-b border-line">
                  <button type="button" aria-expanded={expanded === n.to} onClick={() => setExpanded((e) => (e === n.to ? null : n.to))} className={cn('flex w-full items-center justify-between py-4 text-left font-display text-3xl font-semibold', pathname.startsWith(n.to) ? 'text-forest' : 'text-charcoal')}>
                    {n.label}
                    <ChevronDown size={24} className={cn('transition-transform', expanded === n.to && 'rotate-180')} />
                  </button>
                  {expanded === n.to && (
                    <ul className="pb-4 pl-4">
                      {[{ to: n.to, label: 'Overview' }, ...n.children].map((c) => (
                        <li key={c.to}>
                          <NavLink to={c.to} end className={({ isActive }) => cn('block border-l-2 py-2.5 pl-4 font-heading text-lg font-semibold', isActive ? 'border-gold text-forest' : 'border-line text-charcoal')}>{c.label}</NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <NavLink key={n.to} to={n.to} className={mobileLink}>{n.label}</NavLink>
              ),
            )}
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
