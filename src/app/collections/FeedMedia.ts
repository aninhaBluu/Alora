import type { Access, CollectionConfig } from 'payload'

const isAppUser: Access = ({ req }) => req.user?.collection === 'users'
const isOwner: Access = ({ req }) => {
  if (req.user?.collection !== 'users') return false
  return { owner: { equals: req.user.id } }
}

export const FeedMedia: CollectionConfig = {
  slug: 'feed-media',
  admin: { hidden: true },
  access: {
    read: () => true,
    create: isAppUser,
    update: isOwner,
    delete: isOwner,
  },
  upload: {
    mimeTypes: ['image/*', 'video/*'],
  },
  fields: [
    { name: 'alt', type: 'text', required: true, maxLength: 160 },
    {
      name: 'owner',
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
  ],
}
