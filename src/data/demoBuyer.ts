import type { DemoBuyer } from '../types'

/** Fictional demo buyer profiles. Not real companies. */
export const demoBuyers: DemoBuyer[] = [
  {
    id: 'buyer-nl',
    company: 'Demo Bloom Imports B.V.',
    contact: 'Sanne de Vries (demo)',
    role: 'Purchasing manager',
    country: 'Netherlands',
    city: 'Aalsmeer',
    email: 'buyer@demo-bloom.example',
    phone: '+31 20 555 0142',
    businessType: 'Importer & wholesaler',
    preferredAirport: 'AMS · Amsterdam Schiphol',
    preferredCurrency: 'EUR',
  },
  {
    id: 'buyer-ae',
    company: 'Demo Gulf Floral Trading LLC',
    contact: 'Omar Haddad (demo)',
    role: 'Category buyer',
    country: 'United Arab Emirates',
    city: 'Dubai',
    email: 'buyer@demo-gulf.example',
    phone: '+971 4 555 0187',
    businessType: 'Distributor',
    preferredAirport: 'DXB · Dubai International',
    preferredCurrency: 'USD',
  },
]
