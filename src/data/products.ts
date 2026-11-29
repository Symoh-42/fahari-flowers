import type { Availability, CategoryId, Colour, Grade, Product } from '../types'

/**
 * DEMO CATALOGUE — every value here is illustrative sample data for the frontend MVP.
 * Prices are indicative USD per stem at the shortest length, grade A.
 */

const img = (n: string) => `/images/products/${n}.jpg`

interface Seed {
  id: string
  name: string
  category: CategoryId
  variety: string
  colour: Colour
  colourOptions?: Colour[]
  lengths: number[]
  grades?: Grade[]
  price: number
  perBunch: number
  perBox: number
  moq?: number
  availability: Availability
  description: string
  image: string
  gallery?: string[]
  addedAt: string
  featured?: boolean
  sample?: boolean
}

const PACK: Record<CategoryId, string> = {
  roses: 'Sleeved bunches in full or half boxes',
  'spray-roses': 'Sleeved bunches in half boxes',
  carnations: 'Bunches of 20 in sleeves, full boxes',
  chrysanthemums: 'Bunches of 10, sleeved, full boxes',
  gypsophila: 'Bunches by weight (approx. 250 g), half boxes',
  alstroemeria: 'Bunches of 10, sleeved, full boxes',
  lilies: 'Bunches of 10, buds protected, full boxes',
  'summer-flowers': 'Bunches of 10, sleeved, mixed boxes',
  'fillers-greens': 'Bunches of 10, mixed boxes',
}

const seeds: Seed[] = [
  // Roses
  { id: 'rose-red-freedom', name: 'Red Freedom Rose', category: 'roses', variety: 'Freedom', colour: 'Red', lengths: [40, 50, 60, 70, 80], price: 0.24, perBunch: 20, perBox: 10, availability: 'In stock', featured: true, addedAt: '2026-09-02', image: img('rose-red'), gallery: [img('rose-red'), img('rose-bouquet-kraft'), img('rose-market')], description: 'A classic deep-red rose with a large, velvety head and strong stem. A dependable choice for Valentine’s, events and supermarket bouquets.' },
  { id: 'rose-red-explorer', name: 'Red Explorer Rose', category: 'roses', variety: 'Explorer', colour: 'Red', lengths: [50, 60, 70, 80], price: 0.29, perBunch: 20, perBox: 10, availability: 'Limited', addedAt: '2026-10-11', image: img('rose-bouquet-kraft'), gallery: [img('rose-bouquet-kraft'), img('rose-red')], description: 'Long-stemmed red rose with a tall, elegant bud, suited to premium florists and luxury bouquets.' },
  { id: 'rose-white-avalanche', name: 'White Avalanche Rose', category: 'roses', variety: 'Avalanche', colour: 'White', colourOptions: ['White', 'Pink'], lengths: [40, 50, 60, 70], price: 0.27, perBunch: 20, perBox: 10, availability: 'In stock', featured: true, addedAt: '2026-08-20', image: img('rose-white'), gallery: [img('rose-white'), img('gypsophila')], description: 'Pure white rose with a full head and long vase life, popular for weddings and corporate events.' },
  { id: 'rose-cream-vendela', name: 'Cream Vendela Rose', category: 'roses', variety: 'Vendela', colour: 'Cream', lengths: [40, 50, 60, 70], price: 0.26, perBunch: 20, perBox: 10, availability: 'In stock', addedAt: '2026-07-14', image: img('rose-cream'), description: 'Soft ivory-cream rose with a classic shape, a florist favourite for neutral palettes.' },
  { id: 'rose-pink-mondial', name: 'Pink Mondial Rose', category: 'roses', variety: 'Pink Mondial', colour: 'Pink', lengths: [40, 50, 60, 70], price: 0.28, perBunch: 20, perBox: 10, availability: 'Limited', featured: true, addedAt: '2026-10-28', image: img('rose-pink'), gallery: [img('rose-pink'), img('rose-blush')], description: 'Soft pink rose with a large head and gently ruffled outer petals, for romantic arrangements.' },
  { id: 'rose-blush-sweet-avalanche', name: 'Sweet Avalanche Rose', category: 'roses', variety: 'Sweet Avalanche', colour: 'Pink', lengths: [40, 50, 60], price: 0.27, perBunch: 20, perBox: 10, availability: 'In stock', addedAt: '2026-06-30', image: img('rose-blush'), description: 'Blush-pink rose with a creamy centre and excellent opening.' },
  { id: 'rose-yellow-penny-lane', name: 'Yellow Penny Lane Rose', category: 'roses', variety: 'Penny Lane', colour: 'Yellow', lengths: [40, 50, 60], price: 0.23, perBunch: 20, perBox: 10, availability: 'In stock', addedAt: '2026-09-18', image: img('rose-yellow'), description: 'Bright, clear yellow rose for cheerful bouquets and seasonal promotions.' },
  { id: 'rose-bicolour-esperance', name: 'Bicolour Esperance Rose', category: 'roses', variety: 'Esperance', colour: 'Bicolour', lengths: [40, 50, 60], price: 0.26, perBunch: 20, perBox: 10, availability: 'Pre-order', addedAt: '2026-11-04', image: img('rose-bicolour'), description: 'Cream petals edged with pink-red. A distinctive bicolour for florists and mixed bouquets.' },
  { id: 'rose-mixed-box', name: 'Mixed Colour Rose Box', category: 'roses', variety: 'Assorted', colour: 'Mixed', colourOptions: ['Mixed', 'Red', 'Pink'], lengths: [40, 50], grades: ['A', 'B'], price: 0.19, perBunch: 20, perBox: 12, availability: 'In stock', addedAt: '2026-05-02', image: img('rose-market'), description: 'A ready-mixed box of seasonal rose colours: good value for markets and wholesalers.' },
  // Spray roses
  { id: 'spray-rose-pink', name: 'Pink Spray Rose', category: 'spray-roses', variety: 'Spray rose', colour: 'Pink', colourOptions: ['Pink', 'White'], lengths: [40, 50, 60], price: 0.36, perBunch: 10, perBox: 15, availability: 'In stock', featured: true, addedAt: '2026-10-02', image: img('spray-rose-pink'), description: 'Delicate multi-headed spray rose with 5–8 buds per stem, adding volume and charm.' },
  { id: 'spray-rose-orange', name: 'Orange Spray Rose', category: 'spray-roses', variety: 'Spray rose', colour: 'Orange', lengths: [40, 50], price: 0.34, perBunch: 10, perBox: 15, availability: 'Limited', addedAt: '2026-08-08', image: img('spray-rose-orange'), description: 'Warm orange spray rose for autumn palettes and vibrant mixed bouquets.' },
  // Carnations
  { id: 'carnation-red-don-pedro', name: 'Red Carnation', category: 'carnations', variety: 'Don Pedro', colour: 'Red', lengths: [50, 60, 70], price: 0.14, perBunch: 20, perBox: 25, availability: 'In stock', featured: true, addedAt: '2026-07-22', image: img('carnation-don-pedro'), gallery: [img('carnation-don-pedro'), img('carnation-red')], description: 'Classic red standard carnation with a full, ruffled head and long vase life.' },
  { id: 'carnation-white-everest', name: 'White Carnation', category: 'carnations', variety: 'Everest', colour: 'White', lengths: [50, 60, 70], price: 0.14, perBunch: 20, perBox: 25, availability: 'In stock', addedAt: '2026-07-22', image: img('carnation-everest'), description: 'Clean white carnation, a versatile base for bouquets and designs.' },
  { id: 'carnation-cerise-bizet', name: 'Cerise Carnation', category: 'carnations', variety: 'Bizet', colour: 'Pink', lengths: [50, 60, 70], price: 0.15, perBunch: 20, perBox: 25, availability: 'In stock', addedAt: '2026-08-12', image: img('carnation-bizet'), description: 'Vivid cerise-pink carnation with excellent head size.' },
  { id: 'carnation-purple-baccarat', name: 'Purple Carnation', category: 'carnations', variety: 'Baccarat', colour: 'Purple', lengths: [50, 60], price: 0.16, perBunch: 20, perBox: 25, availability: 'Limited', addedAt: '2026-09-30', image: img('carnation-bacarat-purple'), description: 'Rich purple carnation with a subtle edge for contemporary designs.' },
  { id: 'carnation-orange-hermes', name: 'Orange Carnation', category: 'carnations', variety: 'Hermes Orange', colour: 'Orange', lengths: [50, 60], price: 0.15, perBunch: 20, perBox: 25, availability: 'In stock', addedAt: '2026-10-19', image: img('carnation-hermes-orange'), description: 'Soft salmon-orange carnation, popular for autumn and seasonal bouquets.' },
  { id: 'carnation-bicolour', name: 'Bicolour Carnation', category: 'carnations', variety: 'Bicolour', colour: 'Bicolour', lengths: [50, 60], price: 0.16, perBunch: 20, perBox: 25, availability: 'Pre-order', addedAt: '2026-11-12', image: img('carnation-bicolour'), description: 'Cream carnation with red edging, a distinctive accent flower.' },
  // Chrysanthemums
  { id: 'chrysanthemum-white-pina-colada', name: 'White Disbud Chrysanthemum', category: 'chrysanthemums', variety: 'Pina Colada', colour: 'White', lengths: [60, 70, 80], price: 0.21, perBunch: 10, perBox: 20, availability: 'In stock', featured: true, addedAt: '2026-06-15', image: img('chrysanthemum-pinacolada-white'), description: 'Crisp white chrysanthemum with a clean shape and excellent vase life.' },
  { id: 'chrysanthemum-yellow-pina-colada', name: 'Yellow Chrysanthemum', category: 'chrysanthemums', variety: 'Pina Colada Yellow', colour: 'Yellow', lengths: [60, 70, 80], price: 0.21, perBunch: 10, perBox: 20, availability: 'In stock', addedAt: '2026-06-15', image: img('chrysanthemum-pinacolada-yellow'), gallery: [img('chrysanthemum-pinacolada-yellow'), img('chrysanthemum-yellow')], description: 'Sunny yellow chrysanthemum for bright bouquets and seasonal displays.' },
  { id: 'chrysanthemum-pink-malibu', name: 'Pink Spray Chrysanthemum', category: 'chrysanthemums', variety: 'Malibu Pink', colour: 'Pink', lengths: [60, 70], price: 0.19, perBunch: 10, perBox: 20, availability: 'In stock', addedAt: '2026-08-25', image: img('chrysanthemum-malibu-pink'), description: 'Pink spray chrysanthemum with multiple blooms per stem.' },
  { id: 'chrysanthemum-red-lamira', name: 'Red Spray Chrysanthemum', category: 'chrysanthemums', variety: 'Lamira Red', colour: 'Red', lengths: [60, 70], price: 0.19, perBunch: 10, perBox: 20, availability: 'Limited', addedAt: '2026-09-09', image: img('chrysanthemum-lamira-red'), description: 'Deep red spray chrysanthemum, ideal for festive and autumn arrangements.' },
  // Gypsophila
  { id: 'gypsophila-xlence', name: 'Gypsophila Xlence', category: 'gypsophila', variety: 'Xlence', colour: 'White', lengths: [60, 70, 80], price: 0.42, perBunch: 1, perBox: 30, moq: 30, availability: 'In stock', featured: true, addedAt: '2026-05-21', image: img('gypsophila'), gallery: [img('gypsophila'), img('gypsophila-2')], description: 'Large-flowered gypsophila with dense, bright-white florets. Priced per stem, sold in bunches by weight.' },
  { id: 'gypsophila-million-stars', name: 'Gypsophila Million Stars', category: 'gypsophila', variety: 'Million Stars', colour: 'White', lengths: [60, 70], price: 0.36, perBunch: 1, perBox: 30, moq: 30, availability: 'In stock', addedAt: '2026-04-10', image: img('gypsophila-2'), description: 'Fine, airy gypsophila with small florets, a classic filler.' },
  // Alstroemeria
  { id: 'alstroemeria-mixed', name: 'Alstroemeria Mixed', category: 'alstroemeria', variety: 'Assorted', colour: 'Mixed', colourOptions: ['Mixed', 'White', 'Yellow', 'Pink'], lengths: [60, 70, 80], price: 0.17, perBunch: 10, perBox: 20, availability: 'In stock', addedAt: '2026-07-01', image: img('alstromeria-1'), description: 'Multi-headed alstroemeria in a seasonal mix of colours, with excellent vase life.' },
  { id: 'alstroemeria-yellow', name: 'Alstroemeria Yellow', category: 'alstroemeria', variety: 'Yellow', colour: 'Yellow', lengths: [60, 70, 80], price: 0.18, perBunch: 10, perBox: 20, availability: 'Limited', addedAt: '2026-10-05', image: img('alstromeria-3'), description: 'Clear yellow alstroemeria with dark-flecked inner petals.' },
  // Lilies
  { id: 'lily-oriental-pink', name: 'Oriental Lily Pink', category: 'lilies', variety: 'Oriental', colour: 'Pink', lengths: [70, 80, 90], price: 0.95, perBunch: 10, perBox: 8, availability: 'Limited', featured: true, addedAt: '2026-10-22', image: img('lily-oriental-pink'), description: 'Large, fragrant pink oriental lily with 3–5 buds per stem.' },
  { id: 'lily-oriental-white', name: 'Oriental Lily White', category: 'lilies', variety: 'Oriental', colour: 'White', lengths: [70, 80, 90], price: 0.98, perBunch: 10, perBox: 8, availability: 'Pre-order', addedAt: '2026-11-15', image: img('lily-oriental-white'), gallery: [img('lily-oriental-white'), img('lily-white-2')], description: 'Classic white oriental lily for weddings, hotels and premium arrangements.' },
  { id: 'lily-asiatic-orange', name: 'Asiatic Lily Orange', category: 'lilies', variety: 'Asiatic', colour: 'Orange', lengths: [60, 70, 80], price: 0.62, perBunch: 10, perBox: 8, availability: 'Seasonal', addedAt: '2026-03-18', image: img('lily-asiatic-orange'), description: 'Bright, upward-facing orange Asiatic lily with no scent.' },
  { id: 'lily-longiflorum', name: 'Longiflorum Lily', category: 'lilies', variety: 'Longiflorum', colour: 'White', lengths: [70, 80, 90], price: 0.78, perBunch: 10, perBox: 8, availability: 'Seasonal', addedAt: '2026-02-25', image: img('lily-longiflorum'), description: 'Elegant white trumpet lily, traditional for ceremonies.' },
  // Summer flowers
  { id: 'summer-delphinium', name: 'Delphinium', category: 'summer-flowers', variety: 'Mixed blue', colour: 'Blue', colourOptions: ['Blue', 'White'], lengths: [70, 80, 90], price: 0.48, perBunch: 10, perBox: 10, availability: 'In stock', addedAt: '2026-09-14', image: img('delphiniums-1'), description: 'Tall spikes of blue and white florets that bring height to arrangements.' },
  { id: 'summer-matthiola', name: 'Matthiola (Stock)', category: 'summer-flowers', variety: 'Stock', colour: 'Purple', colourOptions: ['Purple', 'White', 'Pink'], lengths: [60, 70], price: 0.32, perBunch: 10, perBox: 15, availability: 'Seasonal', addedAt: '2026-08-01', image: img('mathiola-1'), description: 'Fragrant, densely flowered stock in soft seasonal colours.' },
  { id: 'summer-sunflower', name: 'Sunflower', category: 'summer-flowers', variety: 'Helianthus', colour: 'Yellow', lengths: [60, 70, 80], price: 0.38, perBunch: 10, perBox: 10, availability: 'Limited', addedAt: '2026-10-30', image: img('helianthus-1'), description: 'Classic sunflower, harvested at bud stage for transport.' },
  { id: 'summer-eryngium', name: 'Eryngium Orion', category: 'summer-flowers', variety: 'Orion', colour: 'Blue', lengths: [50, 60, 70], price: 0.41, perBunch: 10, perBox: 15, availability: 'In stock', addedAt: '2026-07-07', image: img('eryngium-orion-1'), description: 'Steel-blue sea holly with a sculptural, thistle-like head.' },
  { id: 'summer-limonium', name: 'Limonium', category: 'summer-flowers', variety: 'Statice', colour: 'Mixed', lengths: [60, 70], price: 0.22, perBunch: 10, perBox: 20, availability: 'In stock', addedAt: '2026-06-02', image: img('limoniums-1'), description: 'Long-lasting statice in soft colours, fresh or for drying.' },
  { id: 'summer-solidago', name: 'Solidago', category: 'summer-flowers', variety: 'Golden rod', colour: 'Yellow', lengths: [60, 70, 80], price: 0.16, perBunch: 10, perBox: 25, availability: 'In stock', addedAt: '2026-05-12', image: img('solidago-1'), description: 'Golden-yellow plumes that add texture and volume.' },
  // Fillers & greens
  { id: 'green-eucalyptus', name: 'Eucalyptus', category: 'fillers-greens', variety: 'Cinerea', colour: 'Green', lengths: [50, 60, 70], price: 0.18, perBunch: 10, perBox: 25, availability: 'In stock', featured: true, addedAt: '2026-04-28', image: img('eucalyptus-1'), description: 'Silver-green fragrant foliage, a staple for modern bouquets.' },
  { id: 'green-leather-fern', name: 'Leather Fern', category: 'fillers-greens', variety: 'Leatherleaf', colour: 'Green', lengths: [50, 60], price: 0.09, perBunch: 10, perBox: 40, availability: 'In stock', addedAt: '2026-03-11', image: img('leather-fern-1'), description: 'Glossy, durable fern foliage for bouquets and table designs.' },
  { id: 'green-ruscus', name: 'Ruscus', category: 'fillers-greens', variety: 'Italian ruscus', colour: 'Green', lengths: [60, 70, 80], price: 0.12, perBunch: 10, perBox: 30, availability: 'In stock', addedAt: '2026-03-11', image: img('ruscus-1'), description: 'Long-lasting glossy foliage with an elegant, arching form.' },
  { id: 'filler-ammi', name: 'Ammi Visnaga', category: 'fillers-greens', variety: 'Ammi', colour: 'Green', colourOptions: ['Green', 'White'], lengths: [70, 80, 90], price: 0.25, perBunch: 10, perBox: 20, availability: 'Seasonal', addedAt: '2026-09-25', image: img('ammi-visnaga-1'), description: 'Lacy umbels that add an airy, garden-style texture.' },
]

export const products: Product[] = seeds.map((s) => ({
  id: s.id,
  slug: s.id,
  name: s.name,
  category: s.category,
  variety: s.variety,
  colour: s.colour,
  colourOptions: s.colourOptions ?? [s.colour],
  stemLengths: s.lengths,
  grades: s.grades ?? ['Premium', 'A', 'B'],
  basePrice: s.price,
  currency: 'USD',
  unit: 'stem',
  stemsPerBunch: s.perBunch,
  bunchesPerBox: s.perBox,
  moq: s.moq ?? s.perBunch * 10,
  availability: s.availability,
  sampleAvailable: s.sample ?? s.availability !== 'Seasonal',
  packaging: `${s.perBunch > 1 ? `${s.perBunch} stems per bunch · ` : ''}${s.perBox} bunches per box · ${PACK[s.category]}`,
  description: s.description,
  image: s.image,
  gallery: s.gallery ?? [s.image],
  addedAt: s.addedAt,
  featured: s.featured,
}))

export const productById = Object.fromEntries(products.map((p) => [p.id, p])) as Record<string, Product>

export const allColours = Array.from(new Set(products.flatMap((p) => p.colourOptions))).sort()
export const allLengths = Array.from(new Set(products.flatMap((p) => p.stemLengths))).sort((a, b) => a - b)
export const allGrades: Grade[] = ['Premium', 'A', 'B']
export const allAvailability: Availability[] = ['In stock', 'Limited', 'Pre-order', 'Seasonal']
export const allVarieties = Array.from(new Set(products.map((p) => p.variety))).sort()
