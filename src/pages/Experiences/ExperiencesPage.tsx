import { ArrowRight, Handshake, Images, Sprout } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lightbox, MasonryGallery, Photo } from '../../components/experiences/Media'
import { FarmVisitCard } from '../../components/experiences/VisitCards'
import { ButtonLink, DemoTag, SectionHeading } from '../../components/ui'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { content } from '../../services/content'

const FEATURES = [
  { to: '/experiences/farm-visits', icon: Sprout, title: 'Farm Visits', text: 'Discover the farms, growers, and cultivation processes behind Kenyan flowers.', image: content.farmVisits()[0].cover },
  { to: '/experiences/customer-visits', icon: Handshake, title: 'Customer Visits', text: 'Explore our approach to building meaningful relationships with buyers and business partners.', image: content.customerVisits()[3].cover },
  { to: '/experiences/gallery', icon: Images, title: 'Gallery', text: 'Explore photographs of flowers, people, farms, events, and the journey of flowers.', image: content.gallery()[1] },
]

export default function ExperiencesPage() {
  useDocumentTitle('Events & Experiences')
  const preview = content.gallery().filter((i) => i.src).slice(0, 6)
  const [lb, setLb] = useState<number | null>(null)
  const featured = content.featuredFarmVisits().slice(0, 2)
  const nextCustomer = content.customerVisits()[0]

  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest-900 text-ivory">
        <div className="absolute inset-0 -z-10 grid grid-cols-3 opacity-60">
          {['greenhouse-rows', 'rose-market', 'greenhouse-alstroemeria'].map((n) => <img key={n} src={`/images/site/${n}.jpg`} alt="" className="h-full w-full object-cover" />)}
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900 via-forest-900/80 to-forest-900/40" />
        <div className="container-x py-24 sm:py-32">
          <p className="eyebrow text-gold">Events &amp; Experiences</p>
          <h1 className="display mt-4 max-w-4xl text-5xl sm:text-7xl">Connecting People, Farms &amp; Flowers.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d8e0da]">From the flower farms of Kenya to meaningful international customer engagements, explore the experiences behind Fahari Flowers.</p>
          <p className="mt-6"><DemoTag className="bg-forest-900/60">Journal shown with sample entries until genuine visits are published</DemoTag></p>
        </div>
      </section>

      <section className="container-x -mt-12 grid gap-5 md:grid-cols-3">
        {FEATURES.map(({ to, icon: Icon, title, text, image }) => (
          <Link key={to} to={to} className="card group relative z-10 flex flex-col overflow-hidden shadow-[0_24px_50px_-30px_rgba(23,58,44,.45)]">
            <div className="aspect-[16/10] overflow-hidden bg-sand"><Photo image={image} className="transition duration-700 group-hover:scale-105" /></div>
            <div className="flex flex-1 flex-col p-6">
              <Icon size={26} strokeWidth={1.5} className="text-gold-deep" />
              <h2 className="display mt-3 text-3xl text-forest">{title}</h2>
              <p className="mt-2 flex-1 text-stone">{text}</p>
              <p className="mt-5 flex items-center gap-1.5 font-heading text-sm font-bold text-forest">Explore {title.toLowerCase()} <ArrowRight size={16} className="transition group-hover:translate-x-1" /></p>
            </div>
          </Link>
        ))}
      </section>

      <section className="container-x py-20">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Featured" title="From the journal">Sample entries showing how farm visits and customer engagements will be presented.</SectionHeading>
          <ButtonLink to="/experiences/farm-visits" variant="secondary">All farm visits</ButtonLink>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <FarmVisitCard visit={featured[0]} large />
          <div className="grid gap-6">
            <FarmVisitCard visit={featured[1]} />
            <Link to="/experiences/customer-visits" className="group flex gap-5 bg-forest p-6 text-ivory">
              <div className="h-24 w-28 shrink-0 overflow-hidden"><Photo image={nextCustomer.cover} compact /></div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-gold uppercase">{nextCustomer.category} · sample</p>
                <p className="display mt-1 text-2xl">{nextCustomer.title}</p>
                <p className="mt-2 flex items-center gap-1 text-sm text-[#d8e0da]">Customer visits <ArrowRight size={14} className="transition group-hover:translate-x-1" /></p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Gallery preview" title="A World of Flowers, People & Possibilities" />
            <ButtonLink to="/experiences/gallery">Open the gallery <ArrowRight size={16} /></ButtonLink>
          </div>
          <div className="mt-10"><MasonryGallery images={preview} onOpen={setLb} /></div>
        </div>
      </section>
      <Lightbox images={preview} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </>
  )
}
