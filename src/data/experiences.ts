import type { CustomerVisit, FarmVisit, GalleryCategoryId, MediaImage } from '../types'

/**
 * EVENTS & EXPERIENCES — DEMONSTRATION CONTENT
 * Structured like CMS records so it can be replaced by an admin/backend later
 * (see src/services/content.ts). No entry describes a real visit, farm or customer:
 * names in [brackets] and all dates are placeholders until genuine content is supplied.
 */

const site = (n: string) => `/images/site/${n}.jpg`
const prod = (n: string) => `/images/products/${n}.jpg`

export const galleryCategories: { id: GalleryCategoryId; name: string }[] = [
  { id: 'flower-farms', name: 'Flower Farms' },
  { id: 'roses', name: 'Roses' },
  { id: 'other-varieties', name: 'Other Flower Varieties' },
  { id: 'harvesting', name: 'Harvesting' },
  { id: 'grading-quality', name: 'Grading & Quality' },
  { id: 'packaging', name: 'Packaging' },
  { id: 'farm-visits', name: 'Farm Visits' },
  { id: 'customer-visits', name: 'Customer Visits' },
  { id: 'export-logistics', name: 'Export & Logistics' },
  { id: 'events-exhibitions', name: 'Events & Exhibitions' },
]

let n = 0
function img(src: string | null, category: GalleryCategoryId, caption: string, extra: Partial<MediaImage> = {}): MediaImage {
  n += 1
  return { id: `img-${String(n).padStart(3, '0')}`, src, alt: caption, caption, category, source: src ? 'illustrative' : 'placeholder', ratio: 'landscape', ...extra }
}

// ---------------------------------------------------------------- shared images
const I = {
  greenhouseWhite: img(site('greenhouse-white'), 'flower-farms', 'Stock (matthiola) growing under greenhouse cover', { ratio: 'portrait', location: 'Kenya · group farm library' }),
  greenhouseRows: img(site('greenhouse-rows'), 'flower-farms', 'Delphinium rows in a high-altitude greenhouse', { ratio: 'portrait', location: 'Kenya · group farm library' }),
  alstroGreenhouse: img(site('greenhouse-alstroemeria'), 'flower-farms', 'Alstroemeria in bloom, ready for harvest', { location: 'Kenya · group farm library' }),
  polytunnel: img(site('polytunnel'), 'flower-farms', 'Polytunnel growing structure (reference image)'),
  budLight: img(site('bud-light'), 'other-varieties', 'Sunflower bud in early morning light', { ratio: 'portrait', location: 'Kenya · group farm library' }),
  eryngium: img(site('eryngium-field'), 'other-varieties', 'Eryngium (sea holly) in the field', { ratio: 'portrait', location: 'Kenya · group farm library' }),
  roseRed: img(site('rose-red'), 'roses', 'Deep-red standard roses'),
  roseMarket: img(site('rose-market'), 'roses', 'Roses in a full spectrum of colours'),
  roseWhite: img(prod('rose-white'), 'roses', 'White roses with gypsophila', { ratio: 'portrait' }),
  rosePink: img(prod('rose-pink'), 'roses', 'Pink rose, fully opened'),
  roseBicolour: img(prod('rose-bicolour'), 'roses', 'Bicolour rose with red-edged petals'),
  sprayRose: img(prod('spray-rose-pink'), 'roses', 'Pink spray roses in bud'),
  roseKraft: img(prod('rose-bouquet-kraft'), 'packaging', 'Red roses wrapped in kraft paper', { ratio: 'portrait' }),
  chrysYellow: img(prod('chrysanthemum-pinacolada-yellow'), 'other-varieties', 'Yellow chrysanthemums, freshly bunched', { ratio: 'portrait', location: 'Kenya · group farm library' }),
  carnation: img(prod('carnation-bizet'), 'other-varieties', 'Cerise carnation head', { location: 'Kenya · group farm library' }),
  lily: img(prod('lily-oriental-pink'), 'other-varieties', 'Pink oriental lily'),
  gyp: img(prod('gypsophila'), 'other-varieties', 'Gypsophila florets'),
  delph: img(prod('delphiniums-1'), 'flower-farms', 'Delphinium crop under cover', { ratio: 'portrait', location: 'Kenya · group farm library' }),
  ammi: img(prod('ammi-visnaga-1'), 'flower-farms', 'Ammi visnaga growing in the open field', { ratio: 'portrait', location: 'Kenya · group farm library' }),
  dianthusTable: img(prod('dianthus-kiwi-mellow-1'), 'grading-quality', 'Dianthus on the grading table', { location: 'Kenya · group farm library' }),
  trolleys: img(site('trolleys-bunches'), 'packaging', 'Packed bunches on trolleys, ready for dispatch (reference image)'),
  airCargo: img(site('air-cargo'), 'export-logistics', 'Air cargo being loaded (reference image)'),
  apron: img(site('airport-apron'), 'export-logistics', 'Airport apron and cargo operations (reference image)'),
  auction: img(site('auction-hall'), 'events-exhibitions', 'International flower trading hall (reference image)'),
  harvestPh: img(null, 'harvesting', 'Harvesting roses at the right cut stage: photograph to be commissioned'),
  harvestPh2: img(null, 'harvesting', 'Hydrating stems in buckets after harvest: photograph to be commissioned', { ratio: 'portrait' }),
  gradingPh: img(null, 'grading-quality', 'Measuring stem length and head size: photograph to be commissioned'),
  packPh: img(null, 'packaging', 'Sleeving and boxing bunches: photograph to be commissioned', { ratio: 'portrait' }),
  coldPh: img(null, 'export-logistics', 'Pre-cooling in the farm cold store: photograph to be commissioned'),
  visitPh: img(null, 'farm-visits', 'Buyers touring a greenhouse with the grower: photograph to be taken on a future visit'),
  visitPh2: img(null, 'farm-visits', 'Variety walk-through in the growing area: photograph to be taken on a future visit', { ratio: 'portrait' }),
  custPh: img(null, 'customer-visits', 'Buyer meeting with the Fahari team: photograph to be taken at a future meeting'),
  custPh2: img(null, 'customer-visits', 'Product presentation to visiting buyers: photograph to be taken at a future meeting', { ratio: 'portrait' }),
  eventPh: img(null, 'events-exhibitions', 'Fahari stand at an international trade fair: photograph to be taken at a future event', { ratio: 'portrait' }),
}

// ---------------------------------------------------------------- farm visits
export const farmVisits: FarmVisit[] = [
  {
    id: 'fv-01', slug: 'rose-cultivation-greenhouse-tour', title: 'Rose cultivation & greenhouse tour', farmName: '[Partner rose farm, to be confirmed]', county: 'Nakuru County · Naivasha area', date: 'Sample date · [Month Year]',
    summary: 'A sample itinerary showing how a buyer visit to a high-altitude rose farm could run, from the greenhouse to the cold store.',
    body: [
      'The visit opens in the greenhouses, where the grower explains variety selection, cultivation practices and how stem length and head size are managed for export.',
      'Visitors then follow the day’s harvest to the grading hall and cold store, and finish with a sourcing discussion over the season’s availability.',
    ],
    topics: ['Farm tour', 'Greenhouse visit', 'Rose cultivation', 'Cold-chain preparation'], cover: I.greenhouseRows, gallery: [I.greenhouseRows, I.roseRed, I.visitPh, I.coldPh], featured: true, isSample: true,
  },
  {
    id: 'fv-02', slug: 'harvest-to-grading-walkthrough', title: 'From harvest to grading hall', farmName: '[Partner farm, to be confirmed]', county: 'Nyandarua County', date: 'Sample date · [Month Year]',
    summary: 'A sample walk-through following stems from the morning cut to quality inspection, grading and bunching.',
    body: ['Harvest teams cut at the agreed stage and stems go straight into water. In the grading hall, visitors see stems sorted by length, head size and straightness against the buyer specification.'],
    topics: ['Flower harvesting', 'Grading & quality inspection', 'Sorting & packaging'], cover: I.alstroGreenhouse, gallery: [I.alstroGreenhouse, I.harvestPh, I.dianthusTable, I.gradingPh], featured: true, isSample: true,
  },
  {
    id: 'fv-03', slug: 'summer-flowers-open-field', title: 'Summer flowers in the open field', farmName: '[Partner grower, to be confirmed]', county: 'Laikipia County', date: 'Sample date · [Month Year]',
    summary: 'A sample visit to summer-flower and filler production: delphinium, ammi, eryngium and more.',
    body: ['Summer flowers add texture and colour to bouquets. This sample visit shows open-field and covered production of speciality varieties.'],
    topics: ['Farm tour', 'Greenhouse visit', 'Flower harvesting'], cover: I.delph, gallery: [I.delph, I.ammi, I.eryngium, I.budLight], featured: true, isSample: true,
  },
  {
    id: 'fv-04', slug: 'packing-and-cold-chain', title: 'Packing & cold-chain preparation', farmName: '[Pack house, to be confirmed]', county: 'Kiambu County', date: 'Sample date · [Month Year]',
    summary: 'A sample visit to a pack house: sleeving, boxing, labelling and pre-cooling before dispatch to the airport.',
    body: ['Visitors see how bunches are sleeved, boxed and labelled to the buyer’s specification, then pre-cooled and staged for the evening flight.'],
    topics: ['Sorting & packaging', 'Cold-chain preparation'], cover: I.trolleys, gallery: [I.trolleys, I.packPh, I.coldPh, I.roseKraft], isSample: true,
  },
  {
    id: 'fv-05', slug: 'chrysanthemum-and-carnation-production', title: 'Chrysanthemum & carnation production', farmName: '[Partner farm, to be confirmed]', county: 'Meru County', date: 'Sample date · [Month Year]',
    summary: 'A sample visit focused on year-round chrysanthemum and carnation programmes.',
    body: ['Chrysanthemums and carnations are grown for continuity. This sample visit covers planting schedules, colour programmes and quality checks.'],
    topics: ['Greenhouse visit', 'Grading & quality inspection'], cover: I.chrysYellow, gallery: [I.chrysYellow, I.carnation, I.gradingPh], isSample: true,
  },
  {
    id: 'fv-06', slug: 'variety-trial-walk', title: 'Variety trial walk', farmName: '[Partner breeder or grower, to be confirmed]', county: 'Nakuru County', date: 'Sample date · [Month Year]',
    summary: 'A sample visit to see new and trial varieties ahead of the coming season.',
    body: ['Buyers can preview new colours and forms before they reach commercial volumes, and give feedback on what their markets want.'],
    topics: ['Farm tour', 'Rose cultivation'], cover: I.greenhouseWhite, gallery: [I.greenhouseWhite, I.rosePink, I.roseBicolour, I.visitPh2], isSample: true,
  },
]

// ---------------------------------------------------------------- customer visits
export const customerVisits: CustomerVisit[] = [
  {
    id: 'cv-01', slug: 'international-buyer-visit', title: 'International buyer visit to Kenya', category: 'International buyer visit', date: 'Sample date · [Month Year]', location: 'Nairobi & Naivasha, Kenya',
    summary: 'Placeholder for a visit by an international buyer: farm tours, a grading-hall review and a programme planning session.', cover: I.custPh, gallery: [I.custPh, I.greenhouseRows, I.dianthusTable], isSample: true,
  },
  {
    id: 'cv-02', slug: 'season-planning-meeting', title: 'Season planning meeting', category: 'Customer meeting', date: 'Sample date · [Month Year]', location: '[City, Country]',
    summary: 'Placeholder for a customer meeting to plan weekly volumes, varieties and peak-season (Valentine’s, Mother’s Day) programmes.', cover: I.roseMarket, gallery: [I.roseMarket, I.custPh2], isSample: true,
  },
  {
    id: 'cv-03', slug: 'trade-delegation', title: 'Business delegation & sourcing discussions', category: 'Business delegation', date: 'Sample date · [Month Year]', location: 'Nairobi, Kenya',
    summary: 'Placeholder for a trade delegation exploring sourcing from Kenyan growers, with meetings across the supply chain.', cover: I.alstroGreenhouse, gallery: [I.alstroGreenhouse, I.custPh], isSample: true,
  },
  {
    id: 'cv-04', slug: 'new-season-product-presentation', title: 'New-season product presentation', category: 'Product presentation', date: 'Sample date · [Month Year]', location: '[Venue, City]',
    summary: 'Placeholder for presenting new varieties and colour ranges to buyers, with samples and specifications.', cover: I.rosePink, gallery: [I.rosePink, I.roseBicolour, I.sprayRose, I.custPh2], isSample: true,
  },
  {
    id: 'cv-05', slug: 'industry-networking', title: 'Industry networking evening', category: 'Industry networking', date: 'Sample date · [Month Year]', location: '[Venue, City]',
    summary: 'Placeholder for an industry gathering connecting growers, exporters, logistics partners and buyers.', cover: I.custPh2, gallery: [I.custPh2], isSample: true,
  },
  {
    id: 'cv-06', slug: 'international-trade-exhibition', title: 'International trade exhibition', category: 'Trade exhibition', date: 'Sample date · [Month Year]', location: '[Exhibition, City, Country]',
    summary: 'Placeholder for exhibiting at an international horticulture trade fair, with buyer meetings at the Fahari stand.', cover: I.auction, gallery: [I.auction, I.eventPh, I.trolleys], isSample: true,
  },
]

// ---------------------------------------------------------------- gallery
export const galleryImages: MediaImage[] = [
  I.greenhouseRows, I.roseRed, I.greenhouseWhite, I.harvestPh, I.chrysYellow, I.dianthusTable, I.roseMarket, I.trolleys, I.visitPh, I.airCargo,
  I.roseWhite, I.alstroGreenhouse, I.custPh, I.auction, I.eryngium, I.gradingPh, I.sprayRose, I.packPh, I.delph, I.apron,
  I.harvestPh2, I.rosePink, I.carnation, I.coldPh, I.budLight, I.custPh2, I.roseKraft, I.visitPh2, I.ammi, I.lily,
  I.roseBicolour, I.polytunnel, I.eventPh, I.gyp,
]
