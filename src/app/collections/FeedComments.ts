import type { Access, CollectionConfig } from 'payload'

const isAppUser: Access = ({ req }) => req.user?.collection === 'users'
const isOwner: Access = ({ req }) => {
  if (req.user?.collection !== 'users') return false
  return { author: { equals: req.user.id } }
}

export const FeedComments: CollectionConfig = {
  slug: 'feed-comments',
  admin: { hidden: true, useAsTitle: 'content' },
  access: {
    read: () => true,
    create: isAppUser,
    update: isOwner,
    delete: isOwner,
  },
  fields: [
    { name: 'post', type: 'relationship', relationTo: 'feed-posts', required: true },
    { name: 'parent', type: 'relationship', relationTo: 'feed-comments' },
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
    { name: 'content', type: 'textarea', required: true, maxLength: 800 },
  ],
}
