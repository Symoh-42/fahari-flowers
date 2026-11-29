import { CircleCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../ui'

export function FormSuccess({ title, children, onReset, resetLabel = 'Submit another' }: { title: string; children: ReactNode; onReset: () => void; resetLabel?: string }) {
  return (
    <div className="card p-8 text-center" role="status">
      <CircleCheck size={40} className="mx-auto text-forest" />
      <h3 className="display mt-4 text-3xl text-forest">{title}</h3>
      <div className="mx-auto mt-3 max-w-md text-stone">{children}</div>
      <Button variant="secondary" className="mt-6" onClick={onReset}>{resetLabel}</Button>
    </div>
  )
}

export const DEMO_DELAY = 700
export const simulate = () => new Promise((r) => setTimeout(r, DEMO_DELAY))
