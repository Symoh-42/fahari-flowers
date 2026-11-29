/** Company details are editable placeholders. Replace before any public use. */
export const company = {
  name: 'Fahari Flowers',
  tagline: 'Kenya in Bloom. The World in Reach.',
  positioning: 'Kenya’s gateway to the global flower market',
  email: '[sales@your-domain]',
  phone: '+254 [000 000 000]',
  whatsapp: '+254 [000 000 000]',
  address: '[Physical address], [Town/City], Kenya',
  hours: '[Mon–Fri, 08:00–17:00 EAT]',
  registration: '[Company registration no.] · [KRA PIN]',
}

export interface NavItem {
  to: string
  label: string
  description?: string
  children?: NavItem[]
}

export const mainNav: NavItem[] = [
  { to: '/flowers', label: 'Explore Flowers' },
  { to: '/categories', label: 'Categories' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/growers', label: 'For Growers' },
  { to: '/logistics', label: 'Logistics' },
  {
    to: '/experiences',
    label: 'Events & Experiences',
    children: [
      { to: '/experiences/farm-visits', label: 'Farm Visits', description: 'The farms, growers and processes behind Kenyan flowers' },
      { to: '/experiences/customer-visits', label: 'Customer Visits', description: 'Buyer visits, meetings, delegations and trade events' },
      { to: '/experiences/gallery', label: 'Gallery', description: 'Flowers, farms, people and the journey to market' },
    ],
  },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export const destinations = [
  'Netherlands', 'United Kingdom', 'Germany', 'France', 'Belgium', 'Switzerland', 'Norway',
  'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Japan', 'China', 'Singapore', 'Russia', 'United States', 'Other',
]

export const targetMarkets = [
  { name: 'Netherlands', x: 49.6, y: 27.5 },
  { name: 'United Kingdom', x: 47.2, y: 25.5 },
  { name: 'Germany', x: 51.3, y: 27.6 },
  { name: 'France', x: 48.6, y: 31 },
  { name: 'United Arab Emirates', x: 63.6, y: 45.3 },
  { name: 'Japan', x: 87.6, y: 37 },
]

export const KENYA = { x: 60.3, y: 59.2 }
