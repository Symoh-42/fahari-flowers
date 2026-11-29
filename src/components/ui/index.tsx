import { Minus, Plus, X } from 'lucide-react'
import { forwardRef, useEffect, useId, useLayoutEffect, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import type { Availability } from '../../types'
import { cn } from '../../utils/cn'

type Variant = 'primary' | 'secondary' | 'gold' | 'ghost' | 'light'
const variants: Record<Variant, string> = {
  primary: 'bg-forest text-ivory hover:bg-forest-800',
  secondary: 'border-[1.5px] border-forest text-forest hover:bg-forest hover:text-ivory',
  gold: 'bg-gold text-forest hover:bg-[#d4b77c]',
  ghost: 'text-forest hover:bg-forest-100',
  light: 'border-[1.5px] border-ivory/80 text-ivory hover:bg-ivory hover:text-forest',
}
const sizes = { sm: 'h-9 px-3.5 text-[13px]', md: 'h-11 px-5 text-sm', lg: 'h-13 px-7 text-[15px]' }

interface BtnBase {
  variant?: Variant
  size?: keyof typeof sizes
  className?: string
  children: ReactNode
}

export function buttonClass({ variant = 'primary', size = 'md', className }: Omit<BtnBase, 'children'>) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-[2px] font-heading font-bold whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  )
}

export function Button({ variant, size, className, children, ...rest }: BtnBase & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={buttonClass({ variant, size, className })} {...rest}>
      {children}
    </button>
  )
}

export function ButtonLink({ to, variant, size, className, children }: BtnBase & { to: string }) {
  return (
    <Link to={to} className={buttonClass({ variant, size, className })}>
      {children}
    </Link>
  )
}

const AVAIL: Record<Availability, string> = {
  'In stock': 'bg-forest-100 text-[#1f5b3a]',
  Limited: 'bg-gold-100 text-gold-deep',
  'Pre-order': 'bg-[#e7e3f1] text-[#4a3f7a]',
  Seasonal: 'bg-blush/60 text-[#7a3527]',
}

export function AvailabilityBadge({ value, className }: { value: Availability; className?: string }) {
  return <span className={cn('inline-flex items-center rounded-[2px] px-2 py-1 text-[11px] font-semibold tracking-wide', AVAIL[value], className)}>{value}</span>
}

export function DemoTag({ children = 'Demo data', className }: { children?: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-[2px] border border-gold/60 bg-gold-100/70 px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-gold-deep uppercase', className)}>
      {children}
    </span>
  )
}

export function SectionHeading({ eyebrow, title, children, className, light }: { eyebrow?: string; title: ReactNode; children?: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={cn('max-w-2xl', className)}>
      {eyebrow && <p className={cn('eyebrow', light && 'text-gold')}>{eyebrow}</p>}
      <h2 className={cn('display mt-3 text-4xl sm:text-5xl', light ? 'text-ivory' : 'text-forest')}>{title}</h2>
      {children && <div className={cn('mt-4 text-base leading-relaxed', light ? 'text-[#d8e0da]' : 'text-stone')}>{children}</div>}
    </div>
  )
}

export function PageHero({ eyebrow, title, intro, image, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; image?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900/95 via-forest-900/75 to-forest-900/20" />
        </>
      )}
      <div className="container-x relative py-16 sm:py-24">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="display mt-4 max-w-3xl text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d8e0da]">{intro}</p>}
        {children}
      </div>
    </section>
  )
}

interface FieldProps {
  label: string
  error?: string
  hint?: string
  required?: boolean
  className?: string
}

const inputCls = (err?: string) =>
  cn(
    'w-full rounded-[2px] border bg-white px-3.5 py-2.5 text-[15px] text-charcoal transition-colors placeholder:text-stone/60 focus:border-forest focus:outline-none',
    err ? 'border-[#b3261e]' : 'border-line',
  )

function FieldShell({ label, error, hint, required, className, id, children }: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-charcoal">
        {label}
        {required && <span className="text-[#b3261e]"> *</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 text-[13px] text-[#b3261e]" role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-[12px] text-stone">{hint}</p>
      )}
    </div>
  )
}

export const Input = forwardRef<HTMLInputElement, FieldProps & InputHTMLAttributes<HTMLInputElement>>(function Input({ label, error, hint, required, className, ...rest }, ref) {
  const id = useId()
  return (
    <FieldShell {...{ label, error, hint, required, className, id }}>
      <input id={id} ref={ref} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={inputCls(error)} {...rest} />
    </FieldShell>
  )
})

export const Select = forwardRef<HTMLSelectElement, FieldProps & SelectHTMLAttributes<HTMLSelectElement> & { options: string[]; placeholder?: string }>(function Select(
  { label, error, hint, required, className, options, placeholder, ...rest },
  ref,
) {
  const id = useId()
  return (
    <FieldShell {...{ label, error, hint, required, className, id }}>
      <select id={id} ref={ref} aria-invalid={!!error} className={inputCls(error)} {...rest}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldShell>
  )
})

export const Textarea = forwardRef<HTMLTextAreaElement, FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ label, error, hint, required, className, ...rest }, ref) {
  const id = useId()
  return (
    <FieldShell {...{ label, error, hint, required, className, id }}>
      <textarea id={id} ref={ref} rows={4} aria-invalid={!!error} className={inputCls(error)} {...rest} />
    </FieldShell>
  )
})

export function QuantityStepper({ value, onChange, step, min, label = 'Quantity', size = 'md' }: { value: number; onChange: (v: number) => void; step: number; min: number; label?: string; size?: 'sm' | 'md' }) {
  const h = size === 'sm' ? 'h-9' : 'h-11'
  const [draft, setDraft] = useState(String(value))
  useLayoutEffect(() => {
    setDraft(String(value))
  }, [value])
  const commit = () => {
    onChange(Number(draft) || min)
    setDraft(String(value))
  }
  return (
    <div className={cn('inline-flex items-stretch border-[1.5px] border-line bg-white', h)} role="group" aria-label={label}>
      <button type="button" className="flex w-10 items-center justify-center text-forest hover:bg-sand disabled:opacity-40" onClick={() => onChange(Math.max(min, value - step))} disabled={value <= min} aria-label={`Decrease ${label.toLowerCase()}`}>
        <Minus size={16} />
      </button>
      <input
        type="number"
        inputMode="numeric"
        className="num w-20 border-x border-sand text-center font-semibold [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
        value={draft}
        min={min}
        step={step}
        aria-label={label}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && commit()}
      />
      <button type="button" className="flex w-10 items-center justify-center text-forest hover:bg-sand" onClick={() => onChange(value + step)} aria-label={`Increase ${label.toLowerCase()}`}>
        <Plus size={16} />
      </button>
    </div>
  )
}

export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-forest-900/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn('max-h-[92vh] w-full overflow-y-auto bg-ivory shadow-2xl', wide ? 'sm:max-w-3xl' : 'sm:max-w-xl')}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-ivory px-6 py-4">
          <h2 className="font-heading text-lg font-bold text-forest">{title}</h2>
          <button type="button" onClick={onClose} className="p-1 text-stone hover:text-forest" aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

export function EmptyState({ icon, title, children, action, as: H = 'h3' }: { icon: ReactNode; title: string; children?: ReactNode; action?: ReactNode; as?: 'h1' | 'h2' | 'h3' }) {
  return (
    <div className="card flex flex-col items-center px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-100 text-forest">{icon}</div>
      <H className="mt-5 font-heading text-xl font-bold text-forest">{title}</H>
      {children && <p className="mt-2 max-w-md text-stone">{children}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export function Logo({ reversed, className }: { reversed?: boolean; className?: string }) {
  return <img src={reversed ? '/brand/fahari-horizontal-reversed.svg' : '/brand/fahari-horizontal-color.svg'} alt="Fahari Flowers" className={className} />
}
