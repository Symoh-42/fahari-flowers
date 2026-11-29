import { zodResolver } from '@hookform/resolvers/zod'
import { Info } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { destinations } from '../../data/site'
import { Button, Input, Select, Textarea } from '../ui'

const today = () => new Date().toISOString().slice(0, 10)

export const quoteRequestSchema = z.object({
  company: z.string().trim().min(2, 'Enter your company name'),
  contact: z.string().trim().min(2, 'Enter the contact person’s name'),
  email: z.email('Enter a valid business email'),
  phone: z.string().trim().regex(/^[+()\d\s-]{7,20}$/, 'Enter a valid phone number, including country code'),
  country: z.string().min(1, 'Select a country'),
  destination: z.string().trim().min(2, 'Enter the destination airport or city'),
  deliveryDate: z.string().min(1, 'Choose a preferred delivery date').refine((d) => d >= today(), 'Choose a date from today onwards'),
  requirements: z.string().max(800, 'Please keep this under 800 characters').optional(),
})

export type QuoteRequest = z.infer<typeof quoteRequestSchema>

export function QuoteRequestForm({ defaults, onSubmit }: { defaults: Partial<QuoteRequest>; onSubmit: (data: QuoteRequest) => void }) {
  const { register, handleSubmit, formState } = useForm<QuoteRequest>({ resolver: zodResolver(quoteRequestSchema), defaultValues: defaults, mode: 'onTouched' })
  const e = formState.errors
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
      <p className="flex gap-2 bg-gold-100/60 p-3 text-[13px] text-gold-deep sm:col-span-2">
        <Info size={16} className="mt-0.5 shrink-0" />
        Simulated request: details are validated in your browser only and are not transmitted to Fahari Flowers.
      </p>
      <Input label="Company name" required autoComplete="organization" error={e.company?.message} {...register('company')} />
      <Input label="Contact person" required autoComplete="name" error={e.contact?.message} {...register('contact')} />
      <Input label="Business email" type="email" required autoComplete="email" error={e.email?.message} {...register('email')} />
      <Input label="Phone number" type="tel" required autoComplete="tel" placeholder="+31 20 000 0000" error={e.phone?.message} {...register('phone')} />
      <Select label="Country" required options={destinations} placeholder="Select country" error={e.country?.message} {...register('country')} />
      <Input label="Destination airport or city" required placeholder="e.g. AMS · Amsterdam" error={e.destination?.message} {...register('destination')} />
      <Input label="Preferred delivery date" type="date" required min={today()} error={e.deliveryDate?.message} {...register('deliveryDate')} />
      <div className="hidden sm:block" />
      <Textarea label="Additional requirements" className="sm:col-span-2" placeholder="Sleeves, labels, box type, standing order frequency…" error={e.requirements?.message} {...register('requirements')} />
      <Button type="submit" size="lg" className="sm:col-span-2" disabled={formState.isSubmitting}>Prepare demo quotation request</Button>
    </form>
  )
}
