import { CalendarPlus } from 'lucide-react'
import { useState } from 'react'
import { Lightbox } from '../../components/experiences/Media'
import { CustomerVisitEntry } from '../../components/experiences/VisitCards'
import { VisitEnquiryForm } from '../../components/experiences/VisitEnquiryForm'
import { Button, DemoTag, Modal, PageHero, SectionHeading } from '../../components/ui'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { content } from '../../services/content'
import type { CustomerVisit, CustomerVisitCategory } from '../../types'
import { cn } from '../../utils/cn'

const ALL_CATEGORIES: CustomerVisitCategory[] = ['International buyer visit', 'Customer meeting', 'Business delegation', 'Product presentation', 'Sourcing discussion', 'Industry networking', 'Trade exhibition']

export default function CustomerVisitsPage() {
  useDocumentTitle('Customer visits')
  const [cat, setCat] = useState<CustomerVisitCategory | null>(null)
  const [viewer, setViewer] = useState<{ visit: CustomerVisit; index: number } | null>(null)
  const [open, setOpen] = useState(false)
  const visits = content.customerVisits(cat)
  const available = new Set(content.customerVisitCategories())

  return (
    <>
      <PageHero eyebrow="Events & Experiences · Customer visits" title="Building Relationships Beyond Business." image="/images/site/rose-market.jpg"
        intro="We believe strong partnerships begin with meaningful connections. Discover the meetings, visits, and engagements that bring growers, buyers, and the flower industry closer together.">
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button variant="gold" size="lg" onClick={() => setOpen(true)}><CalendarPlus size={18} />Plan a visit or meeting</Button>
          <DemoTag className="bg-forest-900/60">Demonstration entries · no real customers shown</DemoTag>
        </div>
      </PageHero>

      <section className="container-x py-16">
        <SectionHeading eyebrow="Engagements" title="How we meet our partners">
          International buyer visits, customer meetings, delegations, product presentations, sourcing discussions, networking and trade exhibitions. Each entry below is a placeholder showing how genuine engagements will be published.
        </SectionHeading>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)} className={cn('border-[1.5px] px-3.5 py-2 text-[13px] font-semibold', cat === null ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest')}>All</button>
          {ALL_CATEGORIES.filter((c) => available.has(c)).map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn('border-[1.5px] px-3.5 py-2 text-[13px] font-semibold', cat === c ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest')}>{c}</button>
          ))}
        </div>

        <ol className="relative mt-14 space-y-16 md:before:absolute md:before:top-0 md:before:bottom-0 md:before:left-1/2 md:before:w-px md:before:bg-line">
          {visits.map((v, i) => (
            <li key={v.id} className="relative">
              <span aria-hidden="true" className="absolute top-8 left-1/2 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-ivory bg-gold md:block" />
              <CustomerVisitEntry visit={v} flip={i % 2 === 1} onOpenPhotos={() => setViewer({ visit: v, index: 0 })} />
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white py-16">
        <div className="container-x grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="display text-4xl text-forest">Visiting Kenya or meeting at a trade fair?</h2>
            <p className="mt-3 text-stone">We would be glad to arrange farm tours, a grading-hall review or a sourcing meeting around your schedule.</p>
          </div>
          <div className="md:text-right"><Button size="lg" onClick={() => setOpen(true)}><CalendarPlus size={18} />Plan a visit or meeting</Button></div>
        </div>
      </section>

      <Lightbox images={viewer?.visit.gallery ?? []} index={viewer?.index ?? null} onClose={() => setViewer(null)} onIndex={(index) => viewer && setViewer({ ...viewer, index })} />
      <Modal open={open} onClose={() => setOpen(false)} title="Plan a visit or meeting" wide><VisitEnquiryForm kind="customer" onDone={() => setOpen(false)} /></Modal>
    </>
  )
}
