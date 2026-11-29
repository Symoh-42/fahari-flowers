import { zodResolver } from '@hookform/resolvers/zod'
import { Check, Eye, Globe, Handshake, Info, LayoutGrid, LoaderCircle, MessageCircle, Network } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { FormSuccess, simulate } from '../../components/forms/FormSuccess'
import { Button, Input, PageHero, SectionHeading, Select, Textarea } from '../../components/ui'
import { categories } from '../../data/categories'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { cn } from '../../utils/cn'

const BENEFITS = [
  { icon: Eye, t: 'Digital product visibility', d: 'Present your varieties with photos and specifications.' },
  { icon: Globe, t: 'International buyer enquiries', d: 'Access to sourcing requests from buyers abroad.' },
  { icon: LayoutGrid, t: 'Variety & availability presentation', d: 'Show weekly volumes, lengths and grades clearly.' },
  { icon: Handshake, t: 'Wholesale sourcing opportunities', d: 'Programmes and spot orders matched to your production.' },
  { icon: MessageCircle, t: 'Better buyer communication', d: 'Clear specifications and one point of contact.' },
  { icon: Network, t: 'A connected supply network', d: 'Be part of a coordinated Kenyan flower supply chain.' },
]

const COUNTIES = ['Nakuru (incl. Naivasha)', 'Nyandarua', 'Laikipia', 'Meru', 'Kiambu', 'Kajiado', 'Machakos', 'Nyeri', 'Uasin Gishu', 'Trans Nzoia', 'Kericho', 'Murang’a', 'Other']
const CAPACITY = ['Under 10,000 stems/week', '10,000–50,000 stems/week', '50,000–200,000 stems/week', 'Over 200,000 stems/week', 'Seasonal / varies']

const schema = z.object({
  farm: z.string().trim().min(2, 'Enter your farm or business name'),
  contact: z.string().trim().min(2, 'Enter a contact person'),
  email: z.email('Enter a valid email address'),
  phone: z.string().trim().regex(/^[+()\d\s-]{7,20}$/, 'Enter a valid phone number'),
  region: z.string().min(1, 'Select your county or growing region'),
  categories: z.array(z.string()).min(1, 'Select at least one flower category'),
  capacity: z.string().min(1, 'Select an approximate capacity'),
  info: z.string().max(800, 'Please keep this under 800 characters').optional(),
})
type GrowerForm = z.infer<typeof schema>

export default function GrowersPage() {
  useDocumentTitle('For growers')
  const [done, setDone] = useState<string | null>(null)
  const { register, handleSubmit, formState, reset, watch, setValue } = useForm<GrowerForm>({ resolver: zodResolver(schema), defaultValues: { categories: [] }, mode: 'onTouched' })
  const e = formState.errors
  const selected = watch('categories')
  const toggleCat = (id: string) => setValue('categories', selected.includes(id) ? selected.filter((c) => c !== id) : [...selected, id], { shouldValidate: true })

  const onSubmit = async (data: GrowerForm) => {
    await simulate()
    setDone(data.farm)
    reset()
  }

  return (
    <>
      <PageHero eyebrow="For growers & suppliers" title="Bring Your Flowers to a Wider Market." intro="Fahari Flowers is building a platform to present Kenyan growers’ varieties to international wholesale buyers. Register your interest in joining the proposed network." image="/images/site/greenhouse-alstroemeria.jpg" />

      <section className="container-x py-20">
        <SectionHeading eyebrow="Potential benefits" title="Why join the network" />
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <div key={t} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest"><Icon size={22} /></span>
              <div><h3 className="font-heading text-lg font-bold text-forest">{t}</h3><p className="mt-1 text-stone">{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20" id="interest">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="Grower interest form" title="Tell us about your farm">
              <p>Share a few details and the Fahari team would follow up in the live platform. No growers are currently registered through this demo, and submitting does not create a partnership.</p>
            </SectionHeading>
            <img src="/images/site/greenhouse-rows.jpg" alt="" loading="lazy" className="leaf-corner mt-8 hidden aspect-[4/3] w-full object-cover lg:block" />
          </div>
          {done ? (
            <FormSuccess title="Demo submission complete" onReset={() => setDone(null)}>
              Thank you, <b>{done}</b>. This is a simulated submission: your details were validated in the browser and <b>not</b> sent to Fahari Flowers.
            </FormSuccess>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
              <p className="flex gap-2 bg-gold-100/60 p-3 text-[13px] text-gold-deep sm:col-span-2"><Info size={16} className="mt-0.5 shrink-0" />Demo form: nothing is transmitted or stored on a server.</p>
              <Input label="Farm / business name" required error={e.farm?.message} {...register('farm')} />
              <Input label="Contact person" required error={e.contact?.message} {...register('contact')} />
              <Input label="Email" type="email" required error={e.email?.message} {...register('email')} />
              <Input label="Phone" type="tel" required placeholder="+254 7XX XXX XXX" error={e.phone?.message} {...register('phone')} />
              <Select label="County or growing region" required options={COUNTIES} placeholder="Select county" error={e.region?.message} {...register('region')} />
              <Select label="Approximate production capacity" required options={CAPACITY} placeholder="Select capacity" error={e.capacity?.message} {...register('capacity')} />
              <fieldset className="sm:col-span-2">
                <legend className="mb-2 text-[13px] font-semibold">Flower categories <span className="text-[#b3261e]">*</span></legend>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => {
                    const on = selected.includes(c.id)
                    return (
                      <button key={c.id} type="button" aria-pressed={on} onClick={() => toggleCat(c.id)} className={cn('inline-flex items-center gap-1.5 border-[1.5px] px-3 py-1.5 text-[13px] font-semibold', on ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest')}>
                        {on && <Check size={13} />}{c.name}
                      </button>
                    )
                  })}
                </div>
                {e.categories && <p className="mt-1.5 text-[13px] text-[#b3261e]" role="alert">{e.categories.message}</p>}
              </fieldset>
              <Textarea label="Additional information" className="sm:col-span-2" placeholder="Varieties, altitude, packing facilities, current markets…" error={e.info?.message} {...register('info')} />
              <Button type="submit" size="lg" className="sm:col-span-2" disabled={formState.isSubmitting}>
                {formState.isSubmitting ? <><LoaderCircle size={18} className="animate-spin" />Preparing…</> : 'Submit interest (demo)'}
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
