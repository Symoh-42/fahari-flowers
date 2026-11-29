import { ArrowRight, ClipboardCheck, Flower2, Globe, Leaf, Plane, Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GlobalReach } from '../../components/marketing/GlobalReach'
import { ProductCard } from '../../components/products/ProductCard'
import { ButtonLink, SectionHeading } from '../../components/ui'
import { categories } from '../../data/categories'
import { products } from '../../data/products'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

const VALUES = [
  { icon: Sprout, title: 'Kenyan flower sourcing', text: 'Varieties from Kenya’s high-altitude growing regions, sourced through one point of contact.' },
  { icon: Flower2, title: 'Wholesale variety', text: 'Roses, sprays, carnations, chrysanthemums, lilies, summer flowers and greens.' },
  { icon: ClipboardCheck, title: 'Quality-focused handling', text: 'Grading, bunching and packing planned around your specification.' },
  { icon: Plane, title: 'Export & logistics coordination', text: 'Cold-chain handling, export documents and air-freight arrangements, coordinated.' },
]

const STEPS = ['Explore Kenyan flowers', 'Select varieties & specifications', 'Build your wholesale order', 'Request a quotation', 'Coordinate export & delivery']

export default function HomePage() {
  useDocumentTitle('')
  const featured = products.filter((p) => p.featured).slice(0, 8)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-forest-900">
        <img src="/images/site/greenhouse-white.jpg" alt="Flowers growing in a Kenyan greenhouse" className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_40%]" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-900/95 via-forest-900/70 to-forest-900/10" />
        <div className="container-x flex min-h-[640px] flex-col justify-center py-20 lg:min-h-[720px]">
          <p className="eyebrow text-gold">Kenya in Bloom. The World in Reach.</p>
          <h1 className="display mt-5 max-w-3xl text-[44px] text-ivory sm:text-7xl lg:text-[88px]">Kenya’s Finest Flowers. Connected to the World.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#d8e0da]">
            Discover exceptional flowers sourced from Kenya’s growing regions. Explore varieties, compare specifications, and build wholesale orders through one seamless marketplace.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to="/flowers" variant="gold" size="lg">Explore Flowers <ArrowRight size={18} /></ButtonLink>
            <ButtonLink to="/how-it-works" variant="light" size="lg">How It Works</ButtonLink>
          </div>
          <div className="mt-14 inline-flex max-w-full flex-wrap items-center gap-x-4 gap-y-2 self-start bg-ivory/95 px-5 py-3.5 font-heading text-[13px] font-bold text-forest" aria-label="Growers connect to Fahari, which connects to international buyers">
            <span className="flex items-center gap-2"><Sprout size={18} />Kenyan growers</span>
            <span className="hidden h-px w-8 border-t-[1.5px] border-dashed border-gold sm:block" />
            <span className="flex items-center gap-2"><Leaf size={18} />Fahari Flowers</span>
            <span className="hidden h-px w-8 border-t-[1.5px] border-dashed border-gold sm:block" />
            <span className="flex items-center gap-2"><Globe size={18} />International buyers</span>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-sand bg-white">
        <div className="container-x grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <Icon size={30} strokeWidth={1.4} className="shrink-0 text-forest" />
              <div>
                <h3 className="font-heading text-[17px] font-bold text-forest">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-x py-20">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Flower categories" title="Explore by category" />
          <ButtonLink to="/categories" variant="secondary">All categories</ButtonLink>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Link key={c.id} to={`/flowers?category=${c.id}`} className={`group relative overflow-hidden bg-forest ${i === 0 ? 'col-span-2 row-span-2 aspect-square md:col-span-1 md:row-span-1 md:aspect-[3/4] lg:col-span-2 lg:row-span-2 lg:aspect-auto' : 'aspect-[3/4]'}`}>
              <img src={c.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-forest-900/10 to-forest-900/85" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className={`display text-ivory ${i === 0 ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-[28px]'}`}>{c.name}</h3>
                <p className="mt-1 text-xs text-[#d8e0da]">{c.short}</p>
                <p className="mt-2 flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] text-gold uppercase">Explore <ArrowRight size={13} /></p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-white py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Featured · sample data" title="Featured flowers">Indicative wholesale prices for demonstration. Final pricing depends on season, specification and volume.</SectionHeading>
            <ButtonLink to="/flowers" variant="secondary">Explore all flowers</ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-forest py-20 text-ivory">
        <img src="/brand/fahari-symbol-reversed.svg" alt="" className="pointer-events-none absolute -right-16 -bottom-24 h-[420px] opacity-[0.06]" />
        <div className="container-x relative">
          <SectionHeading light eyebrow="How it works" title="From Kenyan farms to your market" />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s, i) => (
              <li key={s} className="border-t-2 border-gold pt-5">
                <span className="display text-5xl text-gold">0{i + 1}</span>
                <p className="mt-2 font-heading text-lg font-bold">{s}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12"><ButtonLink to="/how-it-works" variant="gold">See the full journey <ArrowRight size={16} /></ButtonLink></div>
        </div>
      </section>

      {/* Why Fahari */}
      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
        <div className="relative">
          <img src="/images/site/greenhouse-alstroemeria.jpg" alt="Alstroemeria growing in a greenhouse" loading="lazy" className="leaf-corner aspect-[5/4] w-full object-cover" />
          <div className="absolute -bottom-6 left-6 hidden bg-gold px-6 py-5 font-display text-2xl text-forest italic sm:block">“Fahari” means pride.</div>
        </div>
        <div>
          <SectionHeading eyebrow="Why Fahari Flowers" title="One digital gateway for growers, buyers and logistics">
            <p>Sourcing from Kenya can mean many farms, many contacts and many documents. Fahari Flowers brings them together: a single catalogue of varieties and specifications, one quotation for mixed orders, and coordination of grading, packing, cold chain and export paperwork.</p>
          </SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['Clear specifications', 'Variety, colour, length, grade and packaging on every product.'],
              ['Mixed-variety quotes', 'Combine roses, sprays and fillers in one request.'],
              ['Transparent process', 'See each step from availability to arrival.'],
              ['Grower partnerships', 'A route to international buyers for Kenyan farms.'],
            ].map(([t, d]) => (
              <li key={t} className="border-l-2 border-gold pl-4">
                <p className="font-heading font-bold text-forest">{t}</p>
                <p className="mt-1 text-sm text-stone">{d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3"><ButtonLink to="/about">About Fahari</ButtonLink><ButtonLink to="/growers" variant="secondary">For growers</ButtonLink></div>
        </div>
      </section>

      {/* Global reach */}
      <section className="bg-forest-900 py-20 text-ivory">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading light eyebrow="Global reach" title="Kenyan flowers for buyers worldwide">
            <p>Target buyer markets include the Netherlands, the United Kingdom, Germany, the United Arab Emirates and France, along with other international markets in Europe, the Middle East and Asia.</p>
          </SectionHeading>
          <GlobalReach />
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <img src="/images/site/rose-market.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ivory/90" />
        <div className="container-x relative py-24 text-center">
          <p className="eyebrow">Start sourcing</p>
          <h2 className="display mx-auto mt-4 max-w-3xl text-5xl text-forest sm:text-6xl">Let’s Bring Kenya’s Flowers Closer to Your Market.</h2>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/flowers" size="lg">Explore Flowers</ButtonLink>
            <ButtonLink to="/quote" size="lg" variant="secondary">Request a Wholesale Quote</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
