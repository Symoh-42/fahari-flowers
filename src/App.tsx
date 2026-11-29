import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { PortalLayout } from './components/dashboard/PortalLayout'
import { Layout } from './components/layout/Layout'
import { AppProvider } from './context/AppContext'
import HomePage from './pages/Home/HomePage'

const Marketplace = lazy(() => import('./pages/Marketplace/MarketplacePage'))
const Categories = lazy(() => import('./pages/Categories/CategoriesPage'))
const ProductDetails = lazy(() => import('./pages/ProductDetails/ProductDetailsPage'))
const QuoteBuilder = lazy(() => import('./pages/QuoteBuilder/QuoteBuilderPage'))
const HowItWorks = lazy(() => import('./pages/HowItWorks/HowItWorksPage'))
const Growers = lazy(() => import('./pages/Growers/GrowersPage'))
const Logistics = lazy(() => import('./pages/Logistics/LogisticsPage'))
const About = lazy(() => import('./pages/About/AboutPage'))
const Contact = lazy(() => import('./pages/Contact/ContactPage'))
const Credits = lazy(() => import('./pages/Credits/CreditsPage'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Experiences = lazy(() => import('./pages/Experiences/ExperiencesPage'))
const FarmVisits = lazy(() => import('./pages/Experiences/FarmVisitsPage'))
const FarmVisitDetail = lazy(() => import('./pages/Experiences/FarmVisitDetailPage'))
const CustomerVisits = lazy(() => import('./pages/Experiences/CustomerVisitsPage'))
const Gallery = lazy(() => import('./pages/Experiences/GalleryPage'))
const Portal = {
  SignIn: lazy(() => import('./pages/BuyerDashboard/PortalPages').then((m) => ({ default: m.SignInPage }))),
  Overview: lazy(() => import('./pages/BuyerDashboard/PortalPages').then((m) => ({ default: m.OverviewPage }))),
  Quotations: lazy(() => import('./pages/BuyerDashboard/PortalPages').then((m) => ({ default: m.QuotationsPage }))),
  Saved: lazy(() => import('./pages/BuyerDashboard/PortalPages').then((m) => ({ default: m.SavedPage }))),
  Orders: lazy(() => import('./pages/BuyerDashboard/PortalPages').then((m) => ({ default: m.OrdersPage }))),
  Shipments: lazy(() => import('./pages/BuyerDashboard/PortalPages').then((m) => ({ default: m.ShipmentsPage }))),
  Shipment: lazy(() => import('./pages/BuyerDashboard/PortalPages').then((m) => ({ default: m.ShipmentDetailPage }))),
  Profile: lazy(() => import('./pages/BuyerDashboard/PortalPages').then((m) => ({ default: m.ProfilePage }))),
  Preferences: lazy(() => import('./pages/BuyerDashboard/PortalPages').then((m) => ({ default: m.PreferencesPage }))),
}

function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading">
      <img src="/brand/fahari-symbol-color.svg" alt="" className="h-12 animate-pulse" />
    </div>
  )
}

const s = (el: ReactNode) => <Suspense fallback={<Loading />}>{el}</Suspense>

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'flowers', element: s(<Marketplace />) },
      { path: 'flowers/:slug', element: s(<ProductDetails />) },
      { path: 'categories', element: s(<Categories />) },
      { path: 'quote', element: s(<QuoteBuilder />) },
      { path: 'how-it-works', element: s(<HowItWorks />) },
      { path: 'growers', element: s(<Growers />) },
      { path: 'logistics', element: s(<Logistics />) },
      { path: 'experiences', element: s(<Experiences />) },
      { path: 'experiences/farm-visits', element: s(<FarmVisits />) },
      { path: 'experiences/farm-visits/:slug', element: s(<FarmVisitDetail />) },
      { path: 'experiences/customer-visits', element: s(<CustomerVisits />) },
      { path: 'experiences/gallery', element: s(<Gallery />) },
      { path: 'about', element: s(<About />) },
      { path: 'contact', element: s(<Contact />) },
      { path: 'credits', element: s(<Credits />) },
      { path: 'portal/sign-in', element: s(<Portal.SignIn />) },
      {
        path: 'portal',
        element: <PortalLayout />,
        children: [
          { index: true, element: s(<Portal.Overview />) },
          { path: 'quotations', element: s(<Portal.Quotations />) },
          { path: 'saved', element: s(<Portal.Saved />) },
          { path: 'orders', element: s(<Portal.Orders />) },
          { path: 'shipments', element: s(<Portal.Shipments />) },
          { path: 'shipments/:id', element: s(<Portal.Shipment />) },
          { path: 'profile', element: s(<Portal.Profile />) },
          { path: 'preferences', element: s(<Portal.Preferences />) },
        ],
      },
      { path: '*', element: s(<NotFound />) },
    ],
  },
])

export default function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  )
}
