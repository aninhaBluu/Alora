import config from '@payload-config'
import { getCurrentAppUser } from '@/lib/app-auth'
import { getPayload } from 'payload'

export async function GET() {
  const payload = await getPayload({ config })
  const user = await getCurrentAppUser()
  const result = await payload.find({
    collection: 'orders',
    sort: '-purchasedAt',
    limit: 20,
    depth: 0,
    user: user ?? undefined,
    overrideAccess: false,
  })

  return Response.json({
    orders: result.docs.map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      purchasedAt: order.purchasedAt,
      estimatedDelivery: order.estimatedDelivery,
      carrier: order.carrier,
      trackingCode: order.trackingCode,
      shippingMethod: order.shippingMethod,
      currentLocation: order.currentLocation,
      destination: order.destination,
      items: order.items,
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      timeline: order.timeline,
      isDemo: order.isDemo,
    })),
  })
}
