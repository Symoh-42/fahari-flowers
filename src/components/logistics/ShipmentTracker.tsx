import { Check } from 'lucide-react'
import { SHIPMENT_STAGES, STAGE_NOTES } from '../../data/demoShipments'
import type { DemoShipment, ShipmentStage } from '../../types'
import { cn } from '../../utils/cn'
import { DemoTag } from '../ui'

export function ShipmentTracker({ shipment, stage, compact }: { shipment?: DemoShipment; stage?: ShipmentStage; compact?: boolean }) {
  const current = shipment?.currentStage ?? stage ?? 'Enquiry Received'
  const idx = SHIPMENT_STAGES.indexOf(current)
  const at = (s: ShipmentStage) => shipment?.events.find((e) => e.stage === s)?.at
  return (
    <div>
      {shipment && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="num font-mono text-sm text-stone">{shipment.id} · {shipment.boxes} boxes</p>
            <p className="font-display text-3xl font-semibold text-forest">{shipment.origin.split(',')[0]} → {shipment.destination.split(',')[0]}</p>
          </div>
          <DemoTag>Sample shipment · not live tracking</DemoTag>
        </div>
      )}
      <ol className={cn('grid gap-0', !compact && 'md:grid-cols-8')}>
        {SHIPMENT_STAGES.map((s, i) => {
          const state = i < idx ? 'done' : i === idx ? 'current' : 'todo'
          return (
            <li key={s} className={cn('relative flex gap-4 pb-6 md:pb-0', !compact && 'md:flex-col md:items-center md:gap-3 md:text-center')}>
              {i < SHIPMENT_STAGES.length - 1 && (
                <span aria-hidden="true" className={cn('absolute top-8 bottom-0 left-[15px] w-[2px]', !compact && 'md:top-[15px] md:bottom-auto md:left-[calc(50%+18px)] md:h-[2px] md:w-[calc(100%-36px)]', i < idx ? 'bg-forest' : 'bg-line')} />
              )}
              <span className={cn('relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2', state === 'done' && 'border-forest bg-forest text-ivory', state === 'current' && 'border-gold bg-gold text-forest ring-4 ring-gold/25', state === 'todo' && 'border-line bg-white text-stone')}>
                {state === 'done' ? <Check size={15} strokeWidth={3} /> : <span className="num text-[12px] font-bold">{i + 1}</span>}
              </span>
              <div className="min-w-0">
                <p className={cn('font-heading text-[14px] font-bold', state === 'todo' ? 'text-stone' : 'text-forest')}>{s}</p>
                {state === 'current' && <p className="text-[11px] font-semibold tracking-[0.1em] text-gold-deep uppercase">Current · sample</p>}
                {at(s) && <p className="num text-[12px] text-stone">{at(s)}</p>}
                {compact && <p className="text-[13px] text-stone">{STAGE_NOTES[s]}</p>}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
