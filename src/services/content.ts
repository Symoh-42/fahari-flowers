import { customerVisits, farmVisits, galleryCategories, galleryImages } from '../data/experiences'
import type { CustomerVisitCategory, GalleryCategoryId } from '../types'

/**
 * Content access layer for Events & Experiences.
 * Pages read content only through these functions, so a future admin/backend
 * can replace the local mock data here without touching any UI component.
 */
export const content = {
  galleryCategories: () => galleryCategories,
  gallery: (category?: GalleryCategoryId | null) => (category ? galleryImages.filter((i) => i.category === category) : galleryImages),
  galleryCount: (category: GalleryCategoryId) => galleryImages.filter((i) => i.category === category).length,
  farmVisits: () => farmVisits,
  featuredFarmVisits: () => farmVisits.filter((v) => v.featured),
  farmVisit: (slug: string) => farmVisits.find((v) => v.slug === slug) ?? null,
  customerVisits: (category?: CustomerVisitCategory | null) => (category ? customerVisits.filter((v) => v.category === category) : customerVisits),
  customerVisitCategories: () => Array.from(new Set(customerVisits.map((v) => v.category))),
}
