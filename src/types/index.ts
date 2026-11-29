export type CategoryId =
  | 'roses'
  | 'spray-roses'
  | 'carnations'
  | 'chrysanthemums'
  | 'gypsophila'
  | 'alstroemeria'
  | 'lilies'
  | 'summer-flowers'
  | 'fillers-greens'

export type Colour =
  | 'Red'
  | 'White'
  | 'Pink'
  | 'Yellow'
  | 'Orange'
  | 'Purple'
  | 'Cream'
  | 'Bicolour'
  | 'Mixed'
  | 'Blue'
  | 'Green'

export type Grade = 'Premium' | 'A' | 'B'

export type Availability = 'In stock' | 'Limited' | 'Pre-order' | 'Seasonal'

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'KES'

export interface Category {
  id: CategoryId
  name: string
  short: string
  description: string
  image: string
}

export interface Product {
  id: string
  slug: string
  name: string
  category: CategoryId
  variety: string
  colour: Colour
  /** Other colours the variety can be sourced in (demo) */
  colourOptions: Colour[]
  stemLengths: number[]
  grades: Grade[]
  /** Indicative USD price per stem at the shortest length, grade A */
  basePrice: number
  currency: 'USD'
  unit: 'stem'
  stemsPerBunch: number
  bunchesPerBox: number
  moq: number
  availability: Availability
  sampleAvailable: boolean
  packaging: string
  description: string
  image: string
  gallery: string[]
  addedAt: string
  featured?: boolean
}

export interface QuoteItem {
  key: string
  productId: string
  colour: Colour
  length: number
  grade: Grade
  quantity: number
}

export type PackagingPreference = 'Standard boxes' | 'Sleeved bunches' | 'Retail-ready' | 'Discuss with sales'

export interface QuoteMeta {
  destinationCountry: string
  deliveryDate: string
  packaging: PackagingPreference
  instructions: string
}

export type QuotationStatus = 'Draft' | 'Submitted' | 'Under review' | 'Quoted' | 'Accepted' | 'Expired'

export interface DemoQuotation {
  id: string
  createdAt: string
  title: string
  status: QuotationStatus
  destination: string
  deliveryDate: string
  currency: CurrencyCode
  lines: { productId: string; colour: Colour; length: number; grade: Grade; quantity: number; unitPrice: number }[]
}

export type OrderStatus = 'Confirmed' | 'Preparing' | 'Shipped' | 'Delivered'

export interface DemoOrder {
  id: string
  quotationId: string
  placedAt: string
  status: OrderStatus
  destination: string
  stems: number
  boxes: number
  value: number
  shipmentId?: string
}

export type ShipmentStage =
  | 'Enquiry Received'
  | 'Order Confirmed'
  | 'Preparing Flowers'
  | 'Quality Inspection'
  | 'Packed for Dispatch'
  | 'Awaiting Cargo'
  | 'In Transit'
  | 'Arrived at Destination'

export interface DemoShipment {
  id: string
  orderId: string
  origin: string
  destination: string
  airport: string
  boxes: number
  currentStage: ShipmentStage
  events: { stage: ShipmentStage; at: string; note: string }[]
}

export interface DemoBuyer {
  id: string
  company: string
  contact: string
  role: string
  country: string
  city: string
  email: string
  phone: string
  businessType: string
  preferredAirport: string
  preferredCurrency: CurrencyCode
}

// ---------------------------------------------------------------- Events & Experiences
export type GalleryCategoryId =
  | 'flower-farms'
  | 'roses'
  | 'other-varieties'
  | 'harvesting'
  | 'grading-quality'
  | 'packaging'
  | 'farm-visits'
  | 'customer-visits'
  | 'export-logistics'
  | 'events-exhibitions'

/** illustrative = reference/stock imagery; placeholder = photo still to be taken; authentic = genuine Fahari photo */
export type ImageSource = 'illustrative' | 'placeholder' | 'authentic'

export interface MediaImage {
  id: string
  src: string | null
  alt: string
  caption: string
  category: GalleryCategoryId
  source: ImageSource
  date?: string
  location?: string
  /** relative height hint for the masonry grid */
  ratio?: 'portrait' | 'landscape' | 'square'
}

export type FarmVisitTopic =
  | 'Farm tour'
  | 'Greenhouse visit'
  | 'Rose cultivation'
  | 'Flower harvesting'
  | 'Grading & quality inspection'
  | 'Sorting & packaging'
  | 'Cold-chain preparation'

export interface FarmVisit {
  id: string
  slug: string
  title: string
  farmName: string
  county: string
  date: string
  summary: string
  body: string[]
  topics: FarmVisitTopic[]
  cover: MediaImage
  gallery: MediaImage[]
  featured?: boolean
  isSample: boolean
}

export type CustomerVisitCategory =
  | 'International buyer visit'
  | 'Customer meeting'
  | 'Business delegation'
  | 'Product presentation'
  | 'Sourcing discussion'
  | 'Industry networking'
  | 'Trade exhibition'

export interface CustomerVisit {
  id: string
  slug: string
  title: string
  category: CustomerVisitCategory
  date: string
  location: string
  summary: string
  cover: MediaImage
  gallery: MediaImage[]
  isSample: boolean
}
