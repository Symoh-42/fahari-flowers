import { Camera, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { content } from '../../services/content'
import type { ImageSource, MediaImage } from '../../types'
import { cn } from '../../utils/cn'

const SOURCE_LABEL: Record<ImageSource, string> = {
  illustrative: 'Illustrative image',
  placeholder: 'Photo to come',
  authentic: 'Fahari Flowers photo',
}

export function SourceBadge({ source, className }: { source: ImageSource; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[2px] px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase',
        source === 'authentic' ? 'bg-forest text-ivory' : source === 'placeholder' ? 'bg-ivory/90 text-gold-deep' : 'bg-white/90 text-stone',
        className,
      )}
    >
      {SOURCE_LABEL[source]}
    </span>
  )
}

export const categoryName = (id: MediaImage['category']) => content.galleryCategories().find((c) => c.id === id)?.name ?? id

/** Image or, if no photo exists yet, a branded placeholder. Fills its parent. */
export function Photo({ image, className, sizes = 'cover', eager, compact }: { image: MediaImage; className?: string; sizes?: 'cover' | 'contain'; eager?: boolean; compact?: boolean }) {
  if (!image.src)
    return (
      <div className={cn('relative flex h-full w-full items-center justify-center overflow-hidden bg-forest', className)} role="img" aria-label={`${image.caption} (placeholder)`}>
        <img src="/brand/fahari-symbol-reversed.svg" alt="" className="pointer-events-none absolute -right-6 -bottom-8 h-[70%] opacity-[0.07]" />
        <div className="relative px-6 text-center">
          <Camera size={compact ? 18 : 26} className="mx-auto text-gold" strokeWidth={1.5} />
          {!compact && <p className="mt-2 text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">Photo to come</p>}
        </div>
      </div>
    )
  return <img src={image.src} alt={image.alt} loading={eager ? 'eager' : 'lazy'} className={cn('h-full w-full', sizes === 'cover' ? 'object-cover' : 'object-contain', className)} />
}

/** Full-screen viewer with keyboard, button and swipe navigation. */
export function Lightbox({ images, index, onClose, onIndex }: { images: MediaImage[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [touchX, setTouchX] = useState<number | null>(null)
  const open = index !== null && images.length > 0
  const go = useCallback((d: number) => index !== null && onIndex((index + d + images.length) % images.length), [index, images.length, onIndex])

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prevFocus?.focus()
    }
  }, [open, onClose, go])

  if (!open || index === null) return null
  const image = images[index]
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[60] flex flex-col bg-forest-900/97 text-ivory"
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX === null) return
        const dx = e.changedTouches[0].clientX - touchX
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        setTouchX(null)
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="num text-sm text-[#b9c7bd]">
          {index + 1} / {images.length}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="rounded-full p-2 hover:bg-forest-800" aria-label="Close viewer">
          <X size={26} />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20">
        <div className="relative flex h-full w-full max-w-6xl items-center justify-center">
          {image.src ? (
            <img key={image.id} src={image.src} alt={image.alt} className="max-h-full max-w-full object-contain" />
          ) : (
            <div className="aspect-[4/3] w-full max-w-3xl"><Photo image={image} /></div>
          )}
        </div>
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-forest-800/80 p-3 hover:bg-forest-600 sm:left-6" aria-label="Previous image">
              <ChevronLeft size={26} />
            </button>
            <button type="button" onClick={() => go(1)} className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-forest-800/80 p-3 hover:bg-forest-600 sm:right-6" aria-label="Next image">
              <ChevronRight size={26} />
            </button>
          </>
        )}
      </div>
      <div className="mx-auto w-full max-w-4xl px-5 py-5 text-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">{categoryName(image.category)}</span>
          <SourceBadge source={image.source} />
        </div>
        <p className="mt-2 font-display text-2xl leading-snug sm:text-3xl">{image.caption}</p>
        {(image.date || image.location) && (
          <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-[#b9c7bd]">
            <MapPin size={14} />
            {[image.location, image.date].filter(Boolean).join(' · ')}
          </p>
        )}
      </div>
    </div>
  )
}

/** Masonry grid (CSS columns) of clickable images. */
export function MasonryGallery({ images, onOpen, columns = 'sm:columns-2 lg:columns-3' }: { images: MediaImage[]; onOpen: (i: number) => void; columns?: string }) {
  return (
    <div className={cn('columns-1 gap-4', columns)}>
      {images.map((im, i) => (
        <figure key={im.id} className="mb-4 break-inside-avoid">
          <button
            type="button"
            onClick={() => onOpen(i)}
            className={cn('group relative block w-full overflow-hidden bg-sand text-left', im.ratio === 'portrait' ? 'aspect-[3/4]' : im.ratio === 'square' ? 'aspect-square' : 'aspect-[4/3]')}
            aria-label={`Open image: ${im.caption}`}
          >
            <Photo image={im} className="transition duration-700 group-hover:scale-[1.04]" />
            <span className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-ivory opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="text-[10px] font-semibold tracking-[0.16em] text-gold uppercase">{categoryName(im.category)}</span>
              <span className="mt-1 block font-display text-xl leading-tight">{im.caption}</span>
            </figcaption>
            {im.src && <SourceBadge source={im.source} className="absolute top-3 left-3" />}
          </button>
        </figure>
      ))}
    </div>
  )
}
