import type { Category } from '../types'

const img = (n: string) => `/images/products/${n}.jpg`

export const categories: Category[] = [
  { id: 'roses', name: 'Roses', short: 'Standard roses, 40–80 cm', description: 'Kenya’s signature crop: large heads, strong stems and deep colour from high-altitude growing.', image: img('rose-red') },
  { id: 'spray-roses', name: 'Spray Roses', short: 'Multi-headed sprays', description: 'Several blooms per stem for volume in bouquets, events and supermarket programmes.', image: img('spray-rose-pink') },
  { id: 'carnations', name: 'Carnations', short: 'Standard & spray', description: 'Long-lasting, ruffled blooms in classic and contemporary colours.', image: img('carnation-bizet') },
  { id: 'chrysanthemums', name: 'Chrysanthemums', short: 'Disbud & spray', description: 'Year-round availability in white, yellow, pink and red.', image: img('chrysanthemum-pinacolada-yellow') },
  { id: 'gypsophila', name: 'Gypsophila', short: 'Baby’s breath', description: 'Airy filler for bouquets and a feature flower in its own right.', image: img('gypsophila') },
  { id: 'alstroemeria', name: 'Alstroemeria', short: 'Peruvian lily', description: 'Multi-headed, long vase life and a wide colour range.', image: img('alstromeria-1') },
  { id: 'lilies', name: 'Lilies', short: 'Oriental, Asiatic, Longiflorum', description: 'Statement blooms for events, hotels and premium bouquets.', image: img('lily-oriental-pink') },
  { id: 'summer-flowers', name: 'Summer Flowers', short: 'Delphinium, stock, sunflower & more', description: 'Seasonal and speciality flowers to add texture and colour.', image: img('delphiniums-1') },
  { id: 'fillers-greens', name: 'Fillers & Greens', short: 'Eucalyptus, fern, ruscus', description: 'Foliage and fillers to complete bouquets and arrangements.', image: img('eucalyptus-1') },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<Category['id'], Category>
