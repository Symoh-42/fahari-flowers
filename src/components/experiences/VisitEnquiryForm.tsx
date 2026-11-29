import { zodResolver } from '@hookform/resolvers/zod'
import { CircleCheck, Info, LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { destinations } from '../../data/site'
import { simulate } from '../forms/FormSuccess'
import { Button, Input, Select, Textarea } from '../ui'

const today = () => new Date().toISOString().slice(0, 10)
export const VISIT_PURPOSES = ['Sourcing & variety selection', 'Quality and grading review', 'Programme / partnership discussion', 'Trade delegation', 'Media or content', 'Other']

const schema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name'),
  company: z.string().trim().min(2, 'Enter your company'),
  email: z.email('Enter a valid email address'),
  phone: z.string().trim().regex(/^[+()\d\s-]{7,20}$/, 'Enter a valid phone number, including country code'),
  country: z.string().min(1, 'Select your country'),
  date: z.string().min(1, 'Choose a preferred date').refine((d) => d >= today(), 'Choose a date from today onwards'),
  visitors: z.coerce.number<number>({ error: 'Enter the number of visitors' }).int('Use a whole number').min(1, 'At least 1 visitor').max(30, 'For groups over 30, please contact us'),
  purpose: z.string().min(1, 'Select the purpose of your visit'),
  requirements: z.string().max(800, 'Please keep this under 800 characters').optional(),
})
type VisitEnquiry = z.infer<typeof schema>

export function VisitEnquiryForm({ kind = 'farm', presetPurpose, onDone }: { kind?: 'farm' | 'customer'; presetPurpose?: string; onDone?: () => void }) {
  const [done, setDone] = useState<VisitEnquiry | null>(null)
  const { register, handleSubmit, formState, reset } = useForm<VisitEnquiry>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { visitors: 2, purpose: presetPurpose ?? '' },
  })
  const e = formState.errors

  if (done)
    return (
      <div className="py-4 text-center" role="status">
        <CircleCheck size={40} className="mx-auto text-forest" />
        <h3 className="display mt-3 text-3xl text-forest">Demo visit enquiry prepared</h3>
        <p className="mx-auto mt-3 max-w-md text-stone">
          Thank you, <b>{done.fullName}</b>. This is a <b>simulation</b>: your request for {done.visitors} {done.visitors === 1 ? 'visitor' : 'visitors'} on {done.date} was validated in your browser and was <b>not</b> sent to Fahari Flowers.
          In the live platform, the team would confirm availability and a {kind === 'farm' ? 'farm itinerary' : 'meeting agenda'}.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button variant="secondary" onClick={() => { setDone(null); reset() }}>New enquiry</Button>
          {onDone && <Button onClick={onDone}>Close</Button>}
        </div>
      </div>
    )

  return (
    <form onSubmit={handleSubmit(async (d) => { await simulate(); setDone(d) })} noValidate className="grid gap-4 sm:grid-cols-2">
      <p className="flex gap-2 bg-gold-100/60 p-3 text-[13px] text-gold-deep sm:col-span-2">
        <Info size={16} className="mt-0.5 shrink-0" />
        Demo form: details are validated in your browser only and are not transmitted. Visits are subject to farm availability and biosecurity rules.
      </p>
      <Input label="Full name" required autoComplete="name" error={e.fullName?.message} {...register('fullName')} />
      <Input label="Company" required autoComplete="organization" error={e.company?.message} {...register('company')} />
      <Input label="Email" type="email" required autoComplete="email" error={e.email?.message} {...register('email')} />
      <Input label="Phone" type="tel" required autoComplete="tel" placeholder="+31 20 000 0000" error={e.phone?.message} {...register('phone')} />
      <Select label="Country" required options={['Kenya', ...destinations]} placeholder="Select country" error={e.country?.message} {...register('country')} />
      <Input label={kind === 'farm' ? 'Preferred visit date' : 'Preferred meeting date'} type="date" required min={today()} error={e.date?.message} {...register('date')} />
      <Input label="Number of visitors" type="number" required min={1} max={30} error={e.visitors?.message} {...register('visitors')} />
      <Select label="Purpose of visit" required options={VISIT_PURPOSES} placeholder="Select purpose" error={e.purpose?.message} {...register('purpose')} />
      <Textarea label="Additional requirements" className="sm:col-span-2" placeholder="Varieties of interest, travel dates, accessibility needs, interpreters…" error={e.requirements?.message} {...register('requirements')} />
      <Button type="submit" size="lg" className="sm:col-span-2" disabled={formState.isSubmitting}>
        {formState.isSubmitting ? <><LoaderCircle size={18} className="animate-spin" />Preparing…</> : kind === 'farm' ? 'Request farm visit (demo)' : 'Request meeting (demo)'}
      </Button>
    </form>
  )
}
