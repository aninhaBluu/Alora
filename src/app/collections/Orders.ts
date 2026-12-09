import type { Access, CollectionConfig, Where } from 'payload'

const canManage: Access = ({ req }) => req.user?.collection === 'admins'
const canRead: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  if (req.user?.collection === 'users') {
    const filters: Where[] = [{ customer: { equals: req.user.id } }, { isDemo: { equals: true } }]
    return { or: filters } as Where
  }
  return { isDemo: { equals: true } } as Where
}

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    group: 'Loja',
    useAsTitle: 'orderNumber',
    defaultColumns: ['orderNumber', 'status', 'currentLocation', 'estimatedDelivery'],
  },
  access: {
    read: canRead,
    create: canManage,
    update: canManage,
    delete: canManage,
  },
  defaultSort: '-purchasedAt',
  fields: [
    { name: 'orderNumber', type: 'text', required: true, unique: true, index: true },
    { name: 'customer', type: 'relationship', relationTo: 'users' },
    {
      name: 'isDemo',
      type: 'checkbox',
      defaultValue: false,
      access: {
        create: ({ req }) => req.user?.collection === 'admins',
        update: ({ req }) => req.user?.collection === 'admins',
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      options: [
        { label: 'Pedido confirmado', value: 'confirmed' },
        { label: 'Em preparação', value: 'processing' },
        { label: 'Enviado', value: 'shipped' },
        { label: 'Em transferência', value: 'in_transit' },
        { label: 'Saiu para entrega', value: 'out_for_delivery' },
        { label: 'Entregue', value: 'delivered' },
      ],
    },
    { name: 'purchasedAt', type: 'date', required: true },
    { name: 'estimatedDelivery', type: 'date', required: true },
    { name: 'carrier', type: 'text', required: true },
    { name: 'trackingCode', type: 'text', required: true },
    { name: 'shippingMethod', type: 'text', required: true },
    { name: 'currentLocation', type: 'text', required: true },
    {
      name: 'destination',
      type: 'group',
      fields: [
        { name: 'city', type: 'text', required: true },
        { name: 'state', type: 'text', required: true, maxLength: 2 },
        { name: 'label', type: 'text', required: true },
      ],
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'productId', type: 'text', required: true },
        { name: 'name', type: 'text', required: true },
        { name: 'brand', type: 'text', required: true },
        { name: 'image', type: 'text', required: true },
        { name: 'quantity', type: 'number', required: true, min: 1 },
        { name: 'unitPrice', type: 'number', required: true, min: 0 },
      ],
    },
    { name: 'subtotal', type: 'number', required: true, min: 0 },
    { name: 'shipping', type: 'number', required: true, min: 0 },
    { name: 'total', type: 'number', required: true, min: 0 },
    {
      name: 'timeline',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'status',
          type: 'select',
          required: true,
          options: [
            { label: 'Concluído', value: 'completed' },
            { label: 'Atual', value: 'current' },
            { label: 'Pendente', value: 'pending' },
          ],
        },
        { name: 'label', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
        { name: 'location', type: 'text' },
        { name: 'occurredAt', type: 'date' },
      ],
    },
  ],
}
