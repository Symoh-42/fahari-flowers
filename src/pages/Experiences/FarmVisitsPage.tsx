import { CalendarPlus } from 'lucide-react'
import { useState } from 'react'
import { Photo } from '../../components/experiences/Media'
import { FarmVisitCard } from '../../components/experiences/VisitCards'
import { VisitEnquiryForm } from '../../components/experiences/VisitEnquiryForm'
import { Button, DemoTag, Modal, PageHero, SectionHeading } from '../../components/ui'
import { galleryImages } from '../../data/experiences'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { content } from '../../services/content'
import type { FarmVisitTopic } from '../../types'

const byCaption = (s: string) => galleryImages.find((g) => g.caption.toLowerCase().includes(s))!

const EXPERIENCES: { topic: FarmVisitTopic; text: string; image: ReturnType<typeof byCaption> }[] = [
  { topic: 'Farm tour', text: 'An introduction to the farm, its growing areas, water and environmental practices, and the people behind the crop.', image: byCaption('delphinium rows') },
  { topic: 'Greenhouse visit', text: 'Walk the greenhouses to see varieties at different stages and understand how climate is managed at altitude.', image: byCaption('stock (matthiola)') },
  { topic: 'Rose cultivation', text: 'How growers manage stem length, head size and colour intensity for export-quality roses.', image: byCaption('deep-red standard') },
  { topic: 'Flower harvesting', text: 'Stems are cut at the right stage for each market and moved straight into water.', image: byCaption('harvesting roses') },
  { topic: 'Grading & quality inspection', text: 'Stems are sorted by length, head size and straightness, and checked against the buyer specification.', image: byCaption('grading table') },
  { topic: 'Sorting & packaging', text: 'Bunching, sleeving, boxing and labelling, prepared for each buyer and destination.', image: byCaption('sleeving and boxing') },
  { topic: 'Cold-chain preparation', text: 'Pre-cooling and cold storage before flowers leave for the airport, protecting vase life.', image: byCaption('pre-cooling') },
]

export default function FarmVisitsPage() {
  useDocumentTitle('Farm visits')
  const [open, setOpen] = useState(false)
  const visits = content.farmVisits()
  const featured = visits.filter((v) => v.featured)
  const others = visits.filter((v) => !v.featured)

  return (
    <>
      <PageHero eyebrow="Events & Experiences · Farm visits" title="Experience Where Every Bloom Begins." image="/images/site/greenhouse-rows.jpg"
        intro="Discover the people, farms, and growing environments behind Kenya's exceptional flowers. Explore the journey from cultivation to international markets.">
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button variant="gold" size="lg" onClick={() => setOpen(true)}><CalendarPlus size={18} />Arrange a Farm Visit</Button>
          <DemoTag className="bg-forest-900/60">Sample visits for demonstration</DemoTag>
        </div>
      </PageHero>

      <section className="container-x py-20">
        <SectionHeading eyebrow="Featured farm visits" title="Sample visit itineraries">
          These entries show how farm visits will be documented. Farm names and dates are placeholders. No visit shown here has taken place yet.
        </SectionHeading>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{featured.map((v) => <FarmVisitCard key={v.id} visit={v} />)}</div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="What a visit covers" title="From cultivation to the cold store" />
          <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCES.map((x, i) => (
              <div key={x.topic} className={i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}>
                <div className="leaf-corner aspect-[4/3] overflow-hidden bg-sand"><Photo image={x.image} /></div>
                <p className="num mt-5 font-display text-xl text-gold-deep">0{i + 1}</p>
                <h3 className="font-heading text-xl font-bold text-forest">{x.topic}</h3>
                <p className="mt-2 text-stone">{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionHeading eyebrow="More visits" title="Further sample visits" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{others.map((v) => <FarmVisitCard key={v.id} visit={v} />)}</div>
      </section>

      <section className="bg-forest py-16 text-ivory">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="display text-4xl">Visit Kenya’s flower farms with us</h2>
            <p className="mt-2 max-w-xl text-[#d8e0da]">Tell us when you’d like to come and what you’d like to see. We would build an itinerary around your varieties and markets.</p>
          </div>
          <Button variant="gold" size="lg" onClick={() => setOpen(true)}><CalendarPlus size={18} />Arrange a Farm Visit</Button>
        </div>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title="Arrange a farm visit" wide>
        <VisitEnquiryForm kind="farm" onDone={() => setOpen(false)} />
      </Modal>
    </>
  )
}
