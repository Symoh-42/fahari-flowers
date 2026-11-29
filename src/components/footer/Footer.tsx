import { zodResolver } from '@hookform/resolvers/zod'
import { CircleCheck, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { company } from '../../data/site'
import { Logo } from '../ui'

const schema = z.object({ email: z.email('Enter a valid business email') })

function NewsletterForm() {
  const [done, setDone] = useState<string | null>(null)
  const { register, handleSubmit, formState, reset } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) })
  const onSubmit = ({ email }: z.infer<typeof schema>) => {
    setDone(email)
    reset()
  }
  if (done)
    return (
      <p className="flex items-start gap-2 text-sm text-[#d8e0da]" role="status">
        <CircleCheck size={18} className="mt-0.5 shrink-0 text-gold" />
        <span>
          Demo only: <b className="text-ivory">{done}</b> was not stored or sent anywhere. A live site would confirm your subscription by email.
        </span>
      </p>
    )
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-2">
      <label htmlFor="newsletter" className="text-sm text-[#d8e0da]">
        Availability updates and seasonal programmes
      </label>
      <div className="flex">
        <input id="newsletter" type="email" placeholder="you@company.com" className="min-w-0 flex-1 border border-forest-600 bg-forest-800 px-3.5 py-2.5 text-sm text-ivory placeholder:text-[#8fb09c] focus:border-gold focus:outline-none" {...register('email')} />
        <button type="submit" className="bg-gold px-4 font-heading text-sm font-bold text-forest hover:bg-[#d4b77c]">
          Subscribe
        </button>
      </div>
      {formState.errors.email && <p className="text-[13px] text-[#f3b4ab]">{formState.errors.email.message}</p>}
    </form>
  )
}

const SOCIAL = ['Instagram', 'LinkedIn', 'Facebook', 'YouTube']

export function Footer() {
  return (
    <footer className="no-print bg-forest text-ivory">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Logo reversed className="h-11 w-auto" />
          <p className="mt-5 max-w-xs font-display text-2xl text-gold italic">{company.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#b9c7bd]">A frontend demonstration of a Kenyan flower sourcing and export marketplace. Products, prices, availability and records shown are illustrative.</p>
        </div>
        <div>
          <p className="eyebrow text-gold">Marketplace</p>
          <ul className="mt-4 space-y-2.5 text-sm text-[#d8e0da]">
            {[['/flowers', 'Explore flowers'], ['/categories', 'Flower categories'], ['/quote', 'Quote builder'], ['/portal/sign-in', 'Buyer portal (demo)']].map(([to, l]) => (
              <li key={to}><Link to={to} className="hover:text-ivory">{l}</Link></li>
            ))}
          </ul>
          <p className="eyebrow mt-8 text-gold">Company</p>
          <ul className="mt-4 space-y-2.5 text-sm text-[#d8e0da]">
            {[['/about', 'About Fahari'], ['/experiences', 'Events & experiences'], ['/experiences/gallery', 'Gallery'], ['/how-it-works', 'How it works'], ['/growers', 'For growers'], ['/logistics', 'Logistics & export'], ['/credits', 'Image credits']].map(([to, l]) => (
              <li key={to}><Link to={to} className="hover:text-ivory">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-gold">Contact (placeholders)</p>
          <ul className="mt-4 space-y-3 text-sm text-[#d8e0da]">
            <li className="flex gap-2.5"><Mail size={16} className="mt-0.5 shrink-0 text-gold" />{company.email}</li>
            <li className="flex gap-2.5"><Phone size={16} className="mt-0.5 shrink-0 text-gold" />{company.phone}</li>
            <li className="flex gap-2.5"><MessageCircle size={16} className="mt-0.5 shrink-0 text-gold" />WhatsApp {company.whatsapp}</li>
            <li className="flex gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" />{company.address}</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {SOCIAL.map((s) => (
              <a key={s} href="#social" onClick={(e) => e.preventDefault()} title={`${s} profile (placeholder)`} className="border border-forest-600 px-2.5 py-1.5 text-xs font-semibold text-[#d8e0da] hover:border-gold hover:text-ivory">
                {s}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow mb-4 text-gold">Newsletter</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-forest-800">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-[#8fb09c] sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Fahari Flowers · {company.registration}</span>
          <span>Frontend MVP demo · no live transactions · sample data only</span>
        </div>
      </div>
    </footer>
  )
}
