import { ArrowRight, ClipboardCheck, FileText, Handshake, Layers, Package, Plane, Search, Send, Sprout, Truck } from 'lucide-react'
import { ButtonLink, PageHero, SectionHeading } from '../../components/ui'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

const BUYER = [
  { icon: Search, t: 'Discover flower varieties', d: 'Browse the catalogue by category, colour, length and grade.' },
  { icon: ClipboardCheck, t: 'Review product specifications', d: 'Compare varieties, packaging, minimum orders and indicative prices.' },
  { icon: Layers, t: 'Build a mixed-variety quotation', d: 'Combine roses, sprays and fillers with your preferred lengths and grades.' },
  { icon: Send, t: 'Submit sourcing requirements', d: 'Add destination, delivery date and packaging preferences.' },
  { icon: FileText, t: 'Review quotation and availability', d: 'The sales team confirms availability, pricing and the schedule.' },
  { icon: Plane, t: 'Coordinate export and delivery', d: 'Grading, packing, cold chain, documents and air freight are coordinated.' },
]

const GROWER = [
  { icon: Sprout, t: 'Introduce your farm or flower business', d: 'Share who you are, where you grow and how to reach you.' },
  { icon: Layers, t: 'Share available varieties', d: 'List the varieties, colours and lengths you produce.' },
  { icon: ClipboardCheck, t: 'Provide specifications and availability', d: 'Weekly volumes, grades and seasonal windows.' },
  { icon: Handshake, t: 'Receive potential sourcing enquiries', d: 'Matched to buyer requirements through the platform.' },
  { icon: Package, t: 'Coordinate supply and fulfilment', d: 'Agree harvest, grading, packing and collection.' },
]

function Timeline({ steps, image }: { steps: typeof BUYER; image: string }) {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1fr_380px]">
      <ol className="relative">
        {steps.map(({ icon: Icon, t, d }, i) => (
          <li key={t} className="relative grid grid-cols-[56px_1fr] gap-5 pb-9 last:pb-0">
            {i < steps.length - 1 && <span className="absolute top-14 bottom-0 left-[27px] w-px bg-line" aria-hidden="true" />}
            <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-white text-forest"><Icon size={22} /></span>
            <div className="pt-1.5">
              <p className="num font-display text-xl text-gold-deep">Step {String(i + 1).padStart(2, '0')}</p>
              <h3 className="font-heading text-xl font-bold text-forest">{t}</h3>
              <p className="mt-1 text-stone">{d}</p>
            </div>
          </li>
        ))}
      </ol>
      <img src={image} alt="" loading="lazy" className="leaf-corner hidden aspect-[3/4] w-full object-cover lg:block" />
    </div>
  )
}

export default function HowItWorksPage() {
  useDocumentTitle('How it works')
  return (
    <>
      <PageHero eyebrow="How it works" title="The proposed trading journey" intro="How Fahari Flowers is designed to connect international buyers with Kenyan growers, from first search to delivery." image="/images/site/greenhouse-rows.jpg" />
      <section className="container-x py-20">
        <SectionHeading eyebrow="For buyers" title="From discovery to delivery" />
        <div className="mt-12"><Timeline steps={BUYER} image="/images/site/trolleys-bunches.jpg" /></div>
        <div className="mt-12 flex flex-wrap gap-3"><ButtonLink to="/flowers">Explore flowers <ArrowRight size={16} /></ButtonLink><ButtonLink to="/quote" variant="secondary">Open quote builder</ButtonLink></div>
      </section>
      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="For growers & suppliers" title="From farm to new markets" />
          <div className="mt-12"><Timeline steps={GROWER} image="/images/site/greenhouse-alstroemeria.jpg" /></div>
          <div className="mt-12"><ButtonLink to="/growers">Express interest as a grower <ArrowRight size={16} /></ButtonLink></div>
        </div>
      </section>
      <section className="bg-forest py-16 text-ivory">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4"><Truck size={34} className="text-gold" /><p className="max-w-xl text-lg">Want to see how flowers move from the farm to the aircraft hold, in the cold chain?</p></div>
          <ButtonLink to="/logistics" variant="gold">Logistics &amp; export</ButtonLink>
        </div>
      </section>
    </>
  )
}
