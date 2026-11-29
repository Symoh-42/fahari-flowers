import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products } from '../../data/products'
import type { Availability, CategoryId, Colour, Grade, Product } from '../../types'
import { unitPriceUSD } from '../../utils/pricing'

export type SortKey = 'featured' | 'name' | 'price-asc' | 'price-desc' | 'newest'

export interface Filters {
  q: string
  category: CategoryId[]
  colour: Colour[]
  length: number[]
  grade: Grade[]
  availability: Availability[]
  variety: string
  maxPrice: number | null
  sort: SortKey
}

const list = (v: string | null) => (v ? v.split(',').filter(Boolean) : [])

export const fromPrice = (p: Product) => unitPriceUSD(p, p.stemLengths[0], p.grades.includes('A') ? 'A' : p.grades[0])

export const PRICE_CEILING = Math.ceil(Math.max(...products.map(fromPrice)) * 10) / 10

export function useCatalogueFilters() {
  const [params, setParams] = useSearchParams()

  const filters: Filters = useMemo(
    () => ({
      q: params.get('q') ?? '',
      category: list(params.get('category')) as CategoryId[],
      colour: list(params.get('colour')) as Colour[],
      length: list(params.get('length')).map(Number),
      grade: list(params.get('grade')) as Grade[],
      availability: list(params.get('availability')) as Availability[],
      variety: params.get('variety') ?? '',
      maxPrice: params.get('max') ? Number(params.get('max')) : null,
      sort: (params.get('sort') as SortKey) ?? 'featured',
    }),
    [params],
  )

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value === null || value === '') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const toggle = (key: 'category' | 'colour' | 'length' | 'grade' | 'availability', value: string) => {
    const current = list(params.get(key))
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value]
    set(key, next.join(','))
  }

  const clearAll = () => {
    const next = new URLSearchParams()
    const view = params.get('view')
    if (view) next.set('view', view)
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const q = filters.q.trim().toLowerCase()
    const out = products.filter((p) => {
      if (q && !`${p.name} ${p.variety} ${p.category} ${p.colour}`.toLowerCase().includes(q)) return false
      if (filters.category.length && !filters.category.includes(p.category)) return false
      if (filters.colour.length && !p.colourOptions.some((c) => filters.colour.includes(c))) return false
      if (filters.length.length && !p.stemLengths.some((l) => filters.length.includes(l))) return false
      if (filters.grade.length && !p.grades.some((g) => filters.grade.includes(g))) return false
      if (filters.availability.length && !filters.availability.includes(p.availability)) return false
      if (filters.variety && p.variety !== filters.variety) return false
      if (filters.maxPrice !== null && fromPrice(p) > filters.maxPrice) return false
      return true
    })
    const sorted = [...out]
    switch (filters.sort) {
      case 'name': sorted.sort((a, b) => a.name.localeCompare(b.name)); break
      case 'price-asc': sorted.sort((a, b) => fromPrice(a) - fromPrice(b)); break
      case 'price-desc': sorted.sort((a, b) => fromPrice(b) - fromPrice(a)); break
      case 'newest': sorted.sort((a, b) => b.addedAt.localeCompare(a.addedAt)); break
      default: sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    }
    return sorted
  }, [filters])

  const activeCount =
    filters.category.length + filters.colour.length + filters.length.length + filters.grade.length + filters.availability.length + (filters.variety ? 1 : 0) + (filters.maxPrice !== null ? 1 : 0) + (filters.q ? 1 : 0)

  return { filters, results, set, toggle, clearAll, activeCount, view: (params.get('view') as 'grid' | 'list') ?? 'grid' }
}
