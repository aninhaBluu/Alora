'use client'

import { Check, ChevronDown, Clock3, MapPin, PackageCheck, RefreshCw, Truck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { money } from './data'

type Order = {
  id: string
  orderNumber: string
  status: string
  purchasedAt: string
  estimatedDelivery: string
  carrier: string
  trackingCode: string
  shippingMethod: string
  currentLocation: string
  destination: { city: string; state: string; label: string }
  items: Array<{
    id?: string
    productId: string
    name: string
    brand: string
    image: string
    quantity: number
    unitPrice: number
  }>
  subtotal: number
  shipping: number
  total: number
  timeline: Array<{
    id?: string
    status: 'completed' | 'current' | 'pending'
    label: string
    description: string
    location?: string
    occurredAt?: string
  }>
  isDemo: boolean
}

const statusLabels: Record<string, string> = {
  confirmed: 'Pedido confirmado',
  processing: 'Em preparação',
  shipped: 'Enviado',
  in_transit: 'Em transferência',
  out_for_delivery: 'Saiu para entrega',
  delivered: 'Entregue',
}

const dateTime = (value: string) =>
  new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))

export function PurchasedOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/orders-api', { cache: 'no-store' })
      if (!response.ok) throw new Error()
      const data = await response.json()
      setOrders(data.orders ?? [])
      setExpanded((current) => current ?? data.orders?.[0]?.id ?? null)
    } catch {
      setError('Não foi possível atualizar seus pedidos agora.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void load()
  }, [])

  if (loading)
    return (
      <div className="orders-loading">
        <PackageCheck />
        <span>Atualizando o caminho dos seus pedidos...</span>
      </div>
    )

  if (error)
    return (
      <div className="orders-empty">
        <RefreshCw />
        <h2>O rastreio fez uma pausa.</h2>
        <p>{error}</p>
        <button onClick={() => void load()}>Tentar novamente</button>
      </div>
    )

  if (!orders.length)
    return (
      <div className="orders-empty">
        <PackageCheck />
        <h2>Nenhum pedido a caminho.</h2>
        <p>Quando uma compra for confirmada, todos os detalhes da entrega aparecerão aqui.</p>
      </div>
    )

  return (
    <div className="purchased-orders">
      <div className="orders-intro">
        <div>
          <span className="overline">ACOMPANHAMENTO</span>
          <h2>Seus cuidados estão a caminho.</h2>
        </div>
        <button onClick={() => void load()}>
          <RefreshCw /> Atualizar
        </button>
      </div>
      {orders.map((order) => {
        const isExpanded = expanded === order.id
        return (
          <article className="order-card" key={order.id}>
            <button
              className="order-card-head"
              onClick={() => setExpanded(isExpanded ? null : order.id)}
            >
              <div className="order-status-icon">
                <Truck />
              </div>
              <div>
                <span>{order.orderNumber}</span>
                <h3>{statusLabels[order.status] ?? order.status}</h3>
                <p>
                  <MapPin /> {order.currentLocation}
                </p>
              </div>
              <div className="order-estimate">
                <small>PREVISÃO DE ENTREGA</small>
                <strong>
                  {new Intl.DateTimeFormat('pt-BR', {
                    weekday: 'long',
                    day: '2-digit',
                    month: 'long',
                  }).format(new Date(order.estimatedDelivery))}
                </strong>
              </div>
              <ChevronDown className={isExpanded ? 'open' : ''} />
            </button>
            {isExpanded && (
              <div className="order-card-content">
                {order.isDemo && (
                  <div className="order-demo-note">
                    Pedido demonstrativo para apresentar o acompanhamento de entrega.
                  </div>
                )}
                <div className="order-tracking-summary">
                  <div>
                    <span>Transportadora</span>
                    <b>{order.carrier}</b>
                  </div>
                  <div>
                    <span>Código de rastreio</span>
                    <b>{order.trackingCode}</b>
                  </div>
                  <div>
                    <span>Modalidade</span>
                    <b>{order.shippingMethod}</b>
                  </div>
                  <div>
                    <span>Destino</span>
                    <b>{order.destination.label}</b>
                  </div>
                </div>

                <div className="order-progress">
                  <span
                    style={{
                      width: `${
                        ((order.timeline.filter((step) => step.status === 'completed').length +
                          (order.timeline.some((step) => step.status === 'current') ? 0.5 : 0)) /
                          order.timeline.length) *
                        100
                      }%`,
                    }}
                  />
                </div>

                <div className="order-timeline">
                  <span className="overline">CAMINHO DO PEDIDO</span>
                  {order.timeline.map((step, index) => (
                    <div className={`timeline-step ${step.status}`} key={step.id ?? index}>
                      <div className="timeline-dot">
                        {step.status === 'completed' ? (
                          <Check />
                        ) : step.status === 'current' ? (
                          <Truck />
                        ) : (
                          <span>{index + 1}</span>
                        )}
                      </div>
                      <div>
                        <h4>{step.label}</h4>
                        <p>{step.description}</p>
                        {step.location && (
                          <span>
                            <MapPin /> {step.location}
                          </span>
                        )}
                      </div>
                      <time>
                        {step.occurredAt ? (
                          dateTime(step.occurredAt)
                        ) : (
                          <>
                            <Clock3 /> Aguardando
                          </>
                        )}
                      </time>
                    </div>
                  ))}
                </div>

                <div className="order-products">
                  <span className="overline">PRODUTOS DESTE PEDIDO</span>
                  {order.items.map((item) => (
                    <div key={item.id ?? item.productId}>
                      <img src={item.image} alt="" />
                      <span>
                        <small>{item.brand}</small>
                        <b>{item.name}</b>
                        <em>Quantidade: {item.quantity}</em>
                      </span>
                      <strong>{money(item.unitPrice * item.quantity)}</strong>
                    </div>
                  ))}
                  <footer>
                    <span>
                      Compra realizada em {dateTime(order.purchasedAt)} · Subtotal{' '}
                      {money(order.subtotal)} · Frete{' '}
                      {order.shipping === 0 ? 'grátis' : money(order.shipping)}
                    </span>
                    <b>Total {money(order.total)}</b>
                  </footer>
                </div>
              </div>
            )}
          </article>
        )
      })}
    </div>
  )
}
