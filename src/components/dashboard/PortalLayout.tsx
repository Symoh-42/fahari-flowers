import { FileText, Heart, LayoutGrid, LogOut, Package, Settings, Truck, User } from 'lucide-react'
import { Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { demoBuyers } from '../../data/demoBuyer'
import { cn } from '../../utils/cn'

const NAV = [
  { to: '/portal', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/portal/quotations', label: 'My Quotations', icon: FileText },
  { to: '/portal/saved', label: 'Saved Flowers', icon: Heart },
  { to: '/portal/orders', label: 'Recent Orders', icon: Package },
  { to: '/portal/shipments', label: 'Shipment Tracking', icon: Truck },
  { to: '/portal/profile', label: 'Company Profile', icon: User },
  { to: '/portal/preferences', label: 'Preferences', icon: Settings },
]

export function PortalLayout() {
  const { buyerId, signOut } = useApp()
  const navigate = useNavigate()
  const buyer = demoBuyers.find((b) => b.id === buyerId)
  if (!buyer) return <Navigate to="/portal/sign-in" replace />

  return (
    <div className="container-x grid gap-8 py-8 lg:grid-cols-[250px_1fr] lg:py-10">
      <aside>
        <div className="bg-forest p-5 text-ivory lg:sticky lg:top-24">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-gold uppercase">Buyer portal · demo</p>
          <p className="mt-2 font-heading font-bold">{buyer.company}</p>
          <p className="text-sm text-[#b9c7bd]">{buyer.contact}</p>
          <nav aria-label="Portal" className="-mx-5 mt-5 flex gap-1 overflow-x-auto px-5 pb-1 lg:mx-0 lg:block lg:space-y-0.5 lg:overflow-visible lg:px-0">
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => cn('flex shrink-0 items-center gap-2.5 border-l-2 px-3 py-2.5 text-[14px] font-semibold whitespace-nowrap', isActive ? 'border-gold bg-forest-800 text-ivory' : 'border-transparent text-[#b9c7bd] hover:text-ivory')}>
                <Icon size={17} />{label}
              </NavLink>
            ))}
          </nav>
          <button type="button" onClick={() => { signOut(); navigate('/') }} className="mt-5 flex items-center gap-2 text-sm text-[#b9c7bd] hover:text-ivory">
            <LogOut size={16} />Sign out of demo
          </button>
          <p className="mt-5 border-t border-forest-600 pt-4 text-[11px] leading-relaxed text-[#8fb09c]">No real authentication. All portal data is illustrative sample data.</p>
        </div>
      </aside>
      <div className="min-w-0"><Outlet /></div>
    </div>
  )
}
