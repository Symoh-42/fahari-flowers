import { ClipboardCheck, FileText, Info, Package, Plane, Search, Snowflake, Truck } from 'lucide-react'
import { useState } from 'react'
import { ShipmentTracker } from '../../components/logistics/ShipmentTracker'
import { ButtonLink, DemoTag, PageHero, SectionHeading } from '../../components/ui'
import { demoShipments, SHIPMENT_STAGES } from '../../data/demoShipments'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import type { ShipmentStage } from '../../types'
import { cn } from '../../utils/cn'

const STAGES = [
  { icon: Search, t: 'Sourcing & availability confirmation', d: 'Varieties, volumes and dates are confirmed with growers before the order is accepted.' },
  { icon: ClipboardCheck, t: 'Quality checks & grading', d: 'Stems are checked for length, head size, straightness and condition against the agreed specification.' },
  { icon: Package, t: 'Preparation & packaging', d: 'Flowers are bunched, sleeved, boxed and labelled for the buyer and destination.' },
  { icon: Snowflake, t: 'Cold-chain handling coordination', d: 'Pre-cooling and temperature-controlled storage and transport are planned to protect vase life.' },
  { icon: FileText, t: 'Export documentation', d: 'Commercial invoice, packing list, phytosanitary and origin documents are prepared as required.' },
  { icon: Plane, t: 'Airline cargo & freight coordination', d: 'Space is booked and boxes are delivered to the airport cold room for the agreed flight.' },
  { icon: Truck, t: 'Destination clearance & delivery', d: 'Clearance and onward delivery are arranged with the buyer’s agent or chosen service provider.' },
]

export default function LogisticsPage() {
  useDocumentTitle('Logistics & export')
  const [stage, setStage] = useState<ShipmentStage>('In Transit')
  return (
    <>
      <PageHero eyebrow="Logistics & export" title="From a Kenyan farm to your market" intro="The proposed export and logistics coordination experience: seven stages, managed in the cold chain." image="/images/site/air-cargo.jpg" />

      <section className="container-x py-20">
        <SectionHeading eyebrow="The journey" title="Seven coordinated stages" />
        <ol className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map(({ icon: Icon, t, d }, i) => (
            <li key={t} className="bg-white p-6">
              <div className="flex items-center justify-between"><Icon size={28} strokeWidth={1.5} className="text-forest" /><span className="display text-4xl text-gold">0{i + 1}</span></div>
              <h3 className="mt-5 font-heading text-lg font-bold text-forest">{t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-stone">{d}</p>
            </li>
          ))}
          <li className="relative hidden overflow-hidden bg-forest lg:block">
            <img src="/images/site/airport-apron.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80" />
          </li>
        </ol>
      </section>

      <section className="bg-white py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div className="relative">
            <img src="/images/site/greenhouse-white.jpg" alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <img src="/images/site/auction-hall.jpg" alt="" loading="lazy" className="leaf-corner absolute -right-4 -bottom-10 hidden aspect-[4/3] w-1/2 border-8 border-white object-cover sm:block" />
          </div>
          <div>
            <SectionHeading eyebrow="Farm to buyer" title="Freshness depends on every hour">
              <p>Cut flowers are living products. Harvest timing, hydration, pre-cooling and the speed from cold store to aircraft all affect vase life. The Fahari model is designed to coordinate these steps as one process rather than a chain of hand-offs.</p>
            </SectionHeading>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Illustrative tracking interface" title="Sample shipment tracking" />
          <DemoTag>Sample data · not live cargo tracking</DemoTag>
        </div>
        <div className="card mt-10 p-6 sm:p-8">
          <ShipmentTracker shipment={{ ...demoShipments[0], currentStage: stage, events: demoShipments[1].events.slice(0, SHIPMENT_STAGES.indexOf(stage) + 1) }} />
          <div className="mt-8 border-t border-line pt-6">
            <p className="mb-3 text-[13px] font-semibold text-stone">Preview a status (demo control)</p>
            <div className="flex flex-wrap gap-2">
              {SHIPMENT_STAGES.map((s) => (
                <button key={s} type="button" aria-pressed={stage === s} onClick={() => setStage(s)} className={cn('border-[1.5px] px-3 py-1.5 text-[12.5px] font-semibold', stage === s ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest')}>{s}</button>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-6 flex max-w-3xl gap-2 text-[14px] text-stone"><Info size={18} className="mt-0.5 shrink-0 text-gold-deep" />Actual logistics arrangements depend on the confirmed order, destination, airline capacity and the relevant service providers. No live cargo or shipment updates are connected to this demo.</p>
        <div className="mt-8"><ButtonLink to="/portal/sign-in" variant="secondary">See shipments in the buyer portal (demo)</ButtonLink></div>
      </section>
    </>
  )
}
