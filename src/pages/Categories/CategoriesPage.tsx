import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '../../components/ui'
import { categories } from '../../data/categories'
import { products } from '../../data/products'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

export default function CategoriesPage() {
  useDocumentTitle('Flower categories')
  return (
    <>
      <PageHero eyebrow="Flower categories" title="Nine categories, one sourcing partner" intro="Browse Kenya’s wholesale flower range by category. Each opens the marketplace with that filter applied." image="/images/site/rose-market.jpg" />
      <section className="container-x grid gap-6 py-16 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const n = products.filter((p) => p.category === c.id).length
          return (
            <Link key={c.id} to={`/flowers?category=${c.id}`} className="card group flex flex-col overflow-hidden">
              <div className="aspect-[16/11] overflow-hidden bg-sand">
                <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="display text-3xl text-forest">{c.name}</h2>
                  <span className="num text-xs font-semibold text-stone">{n} products</span>
                </div>
                <p className="eyebrow mt-1">{c.short}</p>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-stone">{c.description}</p>
                <p className="mt-5 flex items-center gap-1.5 font-heading text-sm font-bold text-forest">Explore {c.name.toLowerCase()} <ArrowRight size={16} className="transition group-hover:translate-x-1" /></p>
              </div>
            </Link>
          )
        })}
      </section>
    </>
  )
}
