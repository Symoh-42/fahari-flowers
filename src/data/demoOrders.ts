import type { DemoOrder, DemoQuotation } from '../types'

/** Sample records for the buyer-portal demo. */
export const demoQuotations: DemoQuotation[] = [
  {
    id: 'FF-Q-2611-0412', createdAt: '2026-11-24', title: 'Weekly rose programme · Week 50', status: 'Under review', destination: 'AMS · Netherlands', deliveryDate: '2026-12-11', currency: 'EUR',
    lines: [
      { productId: 'rose-red-freedom', colour: 'Red', length: 60, grade: 'A', quantity: 2400, unitPrice: 0.301 },
      { productId: 'rose-white-avalanche', colour: 'White', length: 50, grade: 'A', quantity: 1200, unitPrice: 0.302 },
      { productId: 'gypsophila-xlence', colour: 'White', length: 70, grade: 'A', quantity: 300, unitPrice: 0.47 },
    ],
  },
  {
    id: 'FF-Q-2611-0407', createdAt: '2026-11-18', title: 'Valentine’s 2027 mixed programme', status: 'Quoted', destination: 'AMS · Netherlands', deliveryDate: '2027-02-09', currency: 'EUR',
    lines: [
      { productId: 'rose-red-freedom', colour: 'Red', length: 70, grade: 'Premium', quantity: 8000, unitPrice: 0.372 },
      { productId: 'rose-pink-mondial', colour: 'Pink', length: 60, grade: 'A', quantity: 3000, unitPrice: 0.347 },
      { productId: 'spray-rose-pink', colour: 'Pink', length: 50, grade: 'A', quantity: 1500, unitPrice: 0.403 },
    ],
  },
  {
    id: 'FF-Q-2610-0391', createdAt: '2026-10-29', title: 'Carnations & fillers trial', status: 'Accepted', destination: 'AMS · Netherlands', deliveryDate: '2026-11-13', currency: 'EUR',
    lines: [
      { productId: 'carnation-red-don-pedro', colour: 'Red', length: 60, grade: 'A', quantity: 2000, unitPrice: 0.157 },
      { productId: 'green-eucalyptus', colour: 'Green', length: 60, grade: 'A', quantity: 600, unitPrice: 0.202 },
    ],
  },
  {
    id: 'FF-Q-2609-0350', createdAt: '2026-09-21', title: 'Chrysanthemum spot order', status: 'Expired', destination: 'AMS · Netherlands', deliveryDate: '2026-10-02', currency: 'EUR',
    lines: [{ productId: 'chrysanthemum-white-pina-colada', colour: 'White', length: 70, grade: 'A', quantity: 1000, unitPrice: 0.235 }],
  },
]

export const demoOrders: DemoOrder[] = [
  { id: 'FF-O-2611-0188', quotationId: 'FF-Q-2610-0391', placedAt: '2026-11-03', status: 'Delivered', destination: 'AMS · Netherlands', stems: 2600, boxes: 6, value: 435.2, shipmentId: 'FF-S-2611-0207' },
  { id: 'FF-O-2611-0201', quotationId: 'FF-Q-2611-0412', placedAt: '2026-11-25', status: 'Preparing', destination: 'AMS · Netherlands', stems: 3900, boxes: 11, value: 1229.6, shipmentId: 'FF-S-2611-0218' },
  { id: 'FF-O-2610-0154', quotationId: 'FF-Q-2609-0350', placedAt: '2026-10-01', status: 'Delivered', destination: 'AMS · Netherlands', stems: 1000, boxes: 5, value: 216.2, shipmentId: 'FF-S-2610-0170' },
]
