import { ArrowRight, Calendar, Images, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { CustomerVisit, FarmVisit } from '../../types'
import { DemoTag } from '../ui'
import { Photo } from './Media'

export function FarmVisitCard({ visit, large }: { visit: FarmVisit; large?: boolean }) {
  const href = `/experiences/farm-visits/${visit.slug}`
  return (
    <article className="card group flex flex-col">
      <Link to={href} className={`relative block overflow-hidden bg-sand ${large ? 'aspect-[16/11]' : 'aspect-[4/3]'}`} tabIndex={-1} aria-hidden="true">
        <Photo image={visit.cover} className="transition duration-700 group-hover:scale-[1.04]" />
        {visit.isSample && <DemoTag className="absolute top-3 left-3 bg-ivory">Sample visit</DemoTag>}
        <span className="absolute right-3 bottom-3 flex items-center gap-1 bg-forest-900/80 px-2 py-1 text-[11px] font-semibold text-ivory"><Images size={13} />{visit.gallery.length}</span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.08em] text-gold-deep uppercase"><MapPin size={13} />{visit.county}</p>
        <h3 className={`display mt-2 text-forest ${large ? 'text-4xl' : 'text-[28px]'}`}>
          <Link to={href} className="hover:underline decoration-1 underline-offset-4">{visit.title}</Link>
        </h3>
        <p className="mt-1 text-[13px] text-stone">{visit.farmName}</p>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-stone">{visit.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {visit.topics.slice(0, 3).map((t) => <span key={t} className="bg-forest-100 px-2 py-1 text-[11.5px] font-semibold text-forest">{t}</span>)}
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <span className="flex items-center gap-1.5 text-[13px] text-stone"><Calendar size={14} />{visit.date}</span>
          <Link to={href} className="flex items-center gap-1.5 font-heading text-sm font-bold text-forest">View Visit <ArrowRight size={16} className="transition group-hover:translate-x-1" /></Link>
        </div>
      </div>
    </article>
  )
}

export function CustomerVisitEntry({ visit, onOpenPhotos, flip }: { visit: CustomerVisit; onOpenPhotos: () => void; flip?: boolean }) {
  return (
    <article className="relative grid gap-6 md:grid-cols-2 md:gap-12">
      <button type="button" onClick={onOpenPhotos} className={`group relative aspect-[4/3] overflow-hidden bg-sand text-left ${flip ? 'md:order-2' : ''}`} aria-label={`View photos: ${visit.title}`}>
        <Photo image={visit.cover} className="transition duration-700 group-hover:scale-[1.04]" />
        <span className="absolute right-3 bottom-3 flex items-center gap-1 bg-forest-900/80 px-2.5 py-1.5 text-[12px] font-semibold text-ivory"><Images size={14} />View {visit.gallery.length} photo{visit.gallery.length > 1 ? 's' : ''}</span>
      </button>
      <div className="flex flex-col justify-center">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-gold-100 px-2 py-1 text-[11.5px] font-semibold text-gold-deep">{visit.category}</span>
          {visit.isSample && <DemoTag>Demonstration entry</DemoTag>}
        </div>
        <h3 className="display mt-3 text-4xl text-forest">{visit.title}</h3>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13.5px] text-stone">
          <span className="flex items-center gap-1.5"><Calendar size={14} />{visit.date}</span>
          <span className="flex items-center gap-1.5"><MapPin size={14} />{visit.location}</span>
        </div>
        <p className="mt-4 text-[16px] leading-relaxed text-stone">{visit.summary}</p>
        {visit.gallery.length > 1 && (
          <div className="mt-5 flex gap-2">
            {visit.gallery.slice(0, 4).map((g) => (
              <button key={g.id} type="button" onClick={onOpenPhotos} className="h-16 w-20 overflow-hidden bg-sand" aria-label={`Open photo: ${g.caption}`}><Photo image={g} compact /></button>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
