import type { DemoShipment, ShipmentStage } from '../types'

export const SHIPMENT_STAGES: ShipmentStage[] = [
  'Enquiry Received',
  'Order Confirmed',
  'Preparing Flowers',
  'Quality Inspection',
  'Packed for Dispatch',
  'Awaiting Cargo',
  'In Transit',
  'Arrived at Destination',
]

export const STAGE_NOTES: Record<ShipmentStage, string> = {
  'Enquiry Received': 'Requirements logged and sent for availability confirmation.',
  'Order Confirmed': 'Varieties, quantities, price and delivery date agreed.',
  'Preparing Flowers': 'Harvest scheduled with growers; flowers hydrated and graded.',
  'Quality Inspection': 'Stem length, head size and condition checked against specification.',
  'Packed for Dispatch': 'Bunched, sleeved, boxed and labelled; pre-cooled in cold store.',
  'Awaiting Cargo': 'Delivered to the airport cold room for the booked flight.',
  'In Transit': 'Flown in the aircraft hold to the destination airport.',
  'Arrived at Destination': 'Landed; customs clearance and onward delivery by the buyer’s agent.',
}

/** Sample shipments — illustrative statuses only. No live tracking. */
export const demoShipments: DemoShipment[] = [
  {
    id: 'FF-S-2611-0218', orderId: 'FF-O-2611-0201', origin: 'Nairobi, Kenya', destination: 'Amsterdam, Netherlands', airport: 'NBO → AMS', boxes: 11, currentStage: 'Quality Inspection',
    events: [
      { stage: 'Enquiry Received', at: '2026-11-24 09:12', note: STAGE_NOTES['Enquiry Received'] },
      { stage: 'Order Confirmed', at: '2026-11-25 15:40', note: STAGE_NOTES['Order Confirmed'] },
      { stage: 'Preparing Flowers', at: '2026-11-27 06:30', note: STAGE_NOTES['Preparing Flowers'] },
      { stage: 'Quality Inspection', at: '2026-11-28 11:05', note: STAGE_NOTES['Quality Inspection'] },
    ],
  },
  {
    id: 'FF-S-2611-0207', orderId: 'FF-O-2611-0188', origin: 'Nairobi, Kenya', destination: 'Amsterdam, Netherlands', airport: 'NBO → AMS', boxes: 6, currentStage: 'Arrived at Destination',
    events: [
      { stage: 'Enquiry Received', at: '2026-10-29 10:20', note: STAGE_NOTES['Enquiry Received'] },
      { stage: 'Order Confirmed', at: '2026-11-03 12:00', note: STAGE_NOTES['Order Confirmed'] },
      { stage: 'Preparing Flowers', at: '2026-11-10 06:15', note: STAGE_NOTES['Preparing Flowers'] },
      { stage: 'Quality Inspection', at: '2026-11-11 10:40', note: STAGE_NOTES['Quality Inspection'] },
      { stage: 'Packed for Dispatch', at: '2026-11-11 16:30', note: STAGE_NOTES['Packed for Dispatch'] },
      { stage: 'Awaiting Cargo', at: '2026-11-11 21:10', note: STAGE_NOTES['Awaiting Cargo'] },
      { stage: 'In Transit', at: '2026-11-12 01:45', note: STAGE_NOTES['In Transit'] },
      { stage: 'Arrived at Destination', at: '2026-11-12 08:55', note: STAGE_NOTES['Arrived at Destination'] },
    ],
  },
  {
    id: 'FF-S-2610-0170', orderId: 'FF-O-2610-0154', origin: 'Nairobi, Kenya', destination: 'Amsterdam, Netherlands', airport: 'NBO → AMS', boxes: 5, currentStage: 'Arrived at Destination',
    events: SHIPMENT_STAGES.map((stage, i) => ({ stage, at: `2026-10-0${Math.min(9, 1 + Math.floor(i / 2))} ${String(8 + i).padStart(2, '0')}:00`, note: STAGE_NOTES[stage] })),
  },
]
