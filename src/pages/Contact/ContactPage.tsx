import { zodResolver } from '@hookform/resolvers/zod'
import { Clock, Info, LoaderCircle, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { FormSuccess, simulate } from '../../components/forms/FormSuccess'
import { Button, Input, PageHero, Select, Textarea } from '../../components/ui'
import { company } from '../../data/site'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

const TOPICS = ['Wholesale quotation', 'Product availability', 'Becoming a grower partner', 'Logistics & export', 'Media & partnerships', 'Other']

const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  company: z.string().trim().optional(),
  email: z.email('Enter a valid email address'),
  topic: z.string().min(1, 'Choose a topic'),
  message: z.string().trim().min(10, 'Please write at least 10 characters').max(1500, 'Please keep this under 1,500 characters'),
})
type ContactForm = z.infer<typeof schema>

export default function ContactPage() {
  useDocumentTitle('Contact')
  const [done, setDone] = useState(false)
  const { register, handleSubmit, formState, reset } = useForm<ContactForm>({ resolver: zodResolver(schema), mode: 'onTouched' })
  const e = formState.errors
  const details = [
    [Mail, 'Business email', company.email],
    [Phone, 'Telephone', company.phone],
    [MessageCircle, 'WhatsApp', company.whatsapp],
    [MapPin, 'Location', company.address],
    [Clock, 'Business hours', company.hours],
  ] as const

  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s talk flowers" intro="Questions about varieties, programmes or partnering as a grower? Contact details below are placeholders for the demo." />
      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {details.map(([Icon, k, v]) => (
              <li key={k} className="flex gap-4 py-4">
                <Icon size={20} className="mt-0.5 shrink-0 text-forest" />
                <div><p className="text-[12px] font-semibold tracking-[0.1em] text-stone uppercase">{k}</p><p className="font-semibold">{v}</p></div>
              </li>
            ))}
          </ul>
          <div className="relative mt-8 flex aspect-[4/3] items-center justify-center overflow-hidden bg-sand" role="img" aria-label="Map placeholder">
            <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(#e4dccb 1px, transparent 1px), linear-gradient(90deg, #e4dccb 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
            <div className="relative text-center">
              <MapPin size={34} className="mx-auto text-forest" />
              <p className="mt-2 font-heading font-bold text-forest">Map placeholder</p>
              <p className="text-sm text-stone">Office location to be confirmed</p>
            </div>
          </div>
        </div>
        <div>
          {done ? (
            <FormSuccess title="Demo message prepared" onReset={() => setDone(false)} resetLabel="Write another message">
              Your message passed validation, but this is a <b>simulation</b>: nothing was sent to Fahari Flowers.
            </FormSuccess>
          ) : (
            <form onSubmit={handleSubmit(async () => { await simulate(); setDone(true); reset() })} noValidate className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
              <h2 className="display text-3xl text-forest sm:col-span-2">Send a message</h2>
              <p className="flex gap-2 bg-gold-100/60 p-3 text-[13px] text-gold-deep sm:col-span-2"><Info size={16} className="mt-0.5 shrink-0" />Demo form: messages are not transmitted.</p>
              <Input label="Your name" required autoComplete="name" error={e.name?.message} {...register('name')} />
              <Input label="Company" autoComplete="organization" error={e.company?.message} {...register('company')} />
              <Input label="Email" type="email" required autoComplete="email" error={e.email?.message} {...register('email')} />
              <Select label="Topic" required options={TOPICS} placeholder="Choose a topic" error={e.topic?.message} {...register('topic')} />
              <Textarea label="Message" required className="sm:col-span-2" rows={6} error={e.message?.message} {...register('message')} />
              <Button type="submit" size="lg" className="sm:col-span-2" disabled={formState.isSubmitting}>
                {formState.isSubmitting ? <><LoaderCircle size={18} className="animate-spin" />Sending…</> : 'Send message (demo)'}
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
