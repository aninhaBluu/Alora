import type { Access, CollectionConfig } from 'payload'

const isAppUser: Access = ({ req }) => req.user?.collection === 'users'
const isOwner: Access = ({ req }) => {
  if (req.user?.collection !== 'users') return false
  return { user: { equals: req.user.id } }
}

export const FeedReactions: CollectionConfig = {
  slug: 'feed-reactions',
  admin: { hidden: true },
  access: {
    read: () => true,
    create: isAppUser,
    update: () => false,
    delete: isOwner,
  },
  fields: [
    { name: 'post', type: 'relationship', relationTo: 'feed-posts', required: true },
    {
      name: 'user',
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
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'Curtida', value: 'like' },
        { label: 'Salvo', value: 'save' },
      ],
    },
  ],
}
