import { ArrowLeft, Calendar, CalendarPlus, MapPin, Sprout } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Lightbox, MasonryGallery, Photo } from '../../components/experiences/Media'
import { FarmVisitCard } from '../../components/experiences/VisitCards'
import { VisitEnquiryForm } from '../../components/experiences/VisitEnquiryForm'
import { Button, ButtonLink, DemoTag, EmptyState, Modal } from '../../components/ui'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { content } from '../../services/content'

export default function FarmVisitDetailPage() {
  const { slug = '' } = useParams()
  const visit = content.farmVisit(slug)
  useDocumentTitle(visit?.title ?? 'Farm visit')
  const [lb, setLb] = useState<number | null>(null)
  const [open, setOpen] = useState(false)

  if (!visit)
    return (
      <div className="container-x py-24">
        <EmptyState icon={<Sprout size={24} />} title="Farm visit not found" as="h1" action={<ButtonLink to="/experiences/farm-visits">All farm visits</ButtonLink>}>This entry may have been removed.</EmptyState>
      </div>
    )
  const more = content.farmVisits().filter((v) => v.id !== visit.id).slice(0, 3)

  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest-900 text-ivory">
        <div className="absolute inset-0 -z-10 opacity-70"><Photo image={visit.cover} eager /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900 via-forest-900/70 to-forest-900/30" />
        <div className="container-x pt-8 pb-16 sm:pb-24">
          <Link to="/experiences/farm-visits" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#d8e0da] hover:text-ivory"><ArrowLeft size={15} />Farm visits</Link>
          <div className="mt-24 sm:mt-40">
            {visit.isSample && <DemoTag className="bg-forest-900/60">Sample visit · demonstration content</DemoTag>}
            <h1 className="display mt-4 max-w-4xl text-5xl sm:text-7xl">{visit.title}</h1>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-[#d8e0da]">
              <span className="flex items-center gap-1.5"><MapPin size={16} className="text-gold" />{visit.farmName} · {visit.county}</span>
              <span className="flex items-center gap-1.5"><Calendar size={16} className="text-gold" />{visit.date}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-display text-3xl leading-snug text-forest">{visit.summary}</p>
          {visit.body.map((p) => <p key={p.slice(0, 20)} className="mt-5 text-[17px] leading-relaxed text-charcoal">{p}</p>)}
        </div>
        <aside className="card h-fit p-6">
          <p className="eyebrow">Visit covers</p>
          <ul className="mt-4 space-y-2">{visit.topics.map((t) => <li key={t} className="flex items-center gap-2 text-[15px]"><span className="h-1.5 w-1.5 rounded-full bg-gold" />{t}</li>)}</ul>
          <Button className="mt-6 w-full" onClick={() => setOpen(true)}><CalendarPlus size={17} />Arrange a similar visit</Button>
          <p className="mt-3 text-[12px] text-stone">Farm name and date are placeholders until genuine content is published.</p>
        </aside>
      </section>

      <section className="bg-white py-16">
        <div className="container-x">
          <h2 className="display text-4xl text-forest">Photo gallery</h2>
          <p className="mt-2 text-sm text-stone">Illustrative and placeholder images. Genuine visit photographs will replace them.</p>
          <div className="mt-8"><MasonryGallery images={visit.gallery} onOpen={setLb} /></div>
        </div>
      </section>

      <section className="container-x py-16">
        <h2 className="display text-4xl text-forest">More farm visits</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">{more.map((v) => <FarmVisitCard key={v.id} visit={v} />)}</div>
      </section>

      <Lightbox images={visit.gallery} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
      <Modal open={open} onClose={() => setOpen(false)} title="Arrange a farm visit" wide><VisitEnquiryForm kind="farm" onDone={() => setOpen(false)} /></Modal>
    </>
  )
}
