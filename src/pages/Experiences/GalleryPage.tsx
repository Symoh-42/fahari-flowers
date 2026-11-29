import { Info } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Lightbox, MasonryGallery } from '../../components/experiences/Media'
import { PageHero } from '../../components/ui'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { content } from '../../services/content'
import type { GalleryCategoryId } from '../../types'
import { cn } from '../../utils/cn'

export default function GalleryPage() {
  useDocumentTitle('Gallery')
  const [params, setParams] = useSearchParams()
  const cat = (params.get('category') as GalleryCategoryId | null) ?? null
  const images = content.gallery(cat)
  const [lb, setLb] = useState<number | null>(null)
  const setCat = (c: GalleryCategoryId | null) => {
    setLb(null)
    setParams(c ? { category: c } : {}, { replace: true })
  }

  return (
    <>
      <PageHero eyebrow="Events & Experiences · Gallery" title="A World of Flowers, People & Possibilities." image="/images/site/greenhouse-white.jpg"
        intro="Flowers, farms, people and the journey to international markets. Select any image to view it full screen." />

      <section className="container-x py-12">
        <div className="sticky top-[72px] z-20 -mx-5 border-b border-line bg-ivory/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter gallery by category">
            <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)} className={cn('shrink-0 border-[1.5px] px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap', cat === null ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest')}>
              All <span className="num opacity-70">{content.gallery().length}</span>
            </button>
            {content.galleryCategories().map((c) => (
              <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className={cn('shrink-0 border-[1.5px] px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap', cat === c.id ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest')}>
                {c.name} <span className="num opacity-70">{content.galleryCount(c.id)}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 flex items-start gap-2 text-[13px] text-stone">
          <Info size={15} className="mt-0.5 shrink-0 text-gold-deep" />
          <span>
            <b>Illustrative image</b> = reference photography from the group farm library or openly licensed sources. <b>Photo to come</b> = a photograph still to be taken. Genuine Fahari Flowers event photographs will be labelled <b>Fahari Flowers photo</b>.
          </span>
        </p>

        <div className="mt-8" aria-live="polite">
          {images.length ? <MasonryGallery images={images} onOpen={setLb} columns="sm:columns-2 lg:columns-3 xl:columns-4" /> : <p className="py-16 text-center text-stone">No images in this category yet.</p>}
        </div>
      </section>

      <Lightbox images={images} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </>
  )
}
