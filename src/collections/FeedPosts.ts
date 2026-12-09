import type { Access, CollectionConfig } from 'payload'

const isAppUser: Access = ({ req }) => req.user?.collection === 'users'
const isOwner: Access = ({ req }) => {
  if (req.user?.collection !== 'users') return false
  return { author: { equals: req.user.id } }
}

const productIds = [
  'serum-orvalho',
  'balm-cor',
  'oleo-raizes',
  'bruma-serena',
  'creme-abraco',
  'batom-argila',
  'perfume-horizonte',
  'mascara-nuvem',
  'guasha-pedra',
  'oleo-corpo',
  'protetor-aurora',
  'pincel-essencial',
]

export const FeedPosts: CollectionConfig = {
  slug: 'feed-posts',
  admin: { hidden: true, useAsTitle: 'content' },
  access: {
    read: () => true,
    create: isAppUser,
    update: isOwner,
    delete: isOwner,
  },
  defaultSort: '-createdAt',
  fields: [
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      access: { create: () => false, update: () => false },
      hooks: {
        beforeValidate: [
          ({ req, value }) => (req.user?.collection === 'users' ? req.user.id : value),
        ],
      },
    },
    {
      name: 'authorName',
      type: 'text',
      required: true,
      access: { create: () => false, update: () => false },
      hooks: {
        beforeValidate: [
          ({ req, value }) =>
            req.user?.collection === 'users' ? String(req.user.displayName) : value,
        ],
      },
    },
    {
      name: 'authorHandle',
      type: 'text',
      required: true,
      access: { create: () => false, update: () => false },
      hooks: {
        beforeValidate: [
          ({ req, value }) => (req.user?.collection === 'users' ? String(req.user.handle) : value),
        ],
      },
    },
    { name: 'content', type: 'textarea', required: true, maxLength: 2000 },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'feed-media',
      hasMany: true,
      maxRows: 4,
      validate: async (value, { req }) => {
        if (!value?.length || req.user?.collection !== 'users') return true
        const ids = value.flatMap((item) =>
          typeof item === 'string'
            ? [item]
            : item && typeof item === 'object' && 'id' in item
              ? [String(item.id)]
              : [],
        )
        const owned = await req.payload.count({
          collection: 'feed-media',
          where: {
            and: [{ id: { in: ids } }, { owner: { equals: req.user.id } }],
          },
          user: req.user,
          overrideAccess: false,
        })
        return owned.totalDocs === ids.length ? true : 'Use apenas mídias enviadas pela sua conta.'
      },
    },
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'conversation',
      options: [
        { label: 'Conversa', value: 'conversation' },
        { label: 'Pergunta', value: 'question' },
        { label: 'Avaliação', value: 'review' },
      ],
    },
    { name: 'rating', type: 'number', min: 1, max: 5 },
    {
      name: 'productId',
      type: 'text',
      validate: (value: unknown) =>
        !value || productIds.includes(String(value)) ? true : 'Produto inválido.',
    },
  ],
}
