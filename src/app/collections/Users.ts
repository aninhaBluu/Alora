import type { Access, CollectionConfig } from 'payload'

const isAppUser: Access = ({ req }) => req.user?.collection === 'users'
const isOwner: Access = ({ req }) => {
  if (req.user?.collection !== 'users') return false
  return { id: { equals: req.user.id } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    hidden: true,
    useAsTitle: 'displayName',
  },
  access: {
    create: () => true,
    read: isOwner,
    update: isOwner,
    delete: isOwner,
    admin: () => false,
  },
  fields: [
    { name: 'displayName', type: 'text', required: true, maxLength: 80 },
    {
      name: 'handle',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: (value: unknown) =>
        typeof value === 'string' && /^[a-z0-9._]{3,24}$/.test(value)
          ? true
          : 'Use de 3 a 24 letras minúsculas, números, ponto ou sublinhado.',
    },
    { name: 'bio', type: 'textarea', maxLength: 240 },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'feed-media',
      access: { create: () => false, update: () => false },
    },
  ],
}
