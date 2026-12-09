import config from '@payload-config'
import { clearAppSession, getCurrentAppUser, setAppSession } from '@/lib/app-auth'
import { getPayload } from 'payload'
import type { File as PayloadFile } from 'payload'

const productIds = new Set([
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
])
const kinds = new Set(['conversation', 'question', 'review'])

const text = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

function jsonError(message: string, status = 400) {
  return Response.json({ ok: false, error: message }, { status })
}

export async function GET(_request: Request, context: { params: Promise<{ action: string }> }) {
  const { action } = await context.params
  const payload = await getPayload({ config })

  if (action === 'me') {
    const user = await getCurrentAppUser()
    return Response.json({
      user: user ? { id: user.id, displayName: user.displayName, handle: user.handle } : null,
    })
  }

  if (action !== 'posts') return jsonError('Ação não encontrada.', 404)

  const [postResult, commentResult, reactionResult] = await Promise.all([
    payload.find({
      collection: 'feed-posts',
      limit: 40,
      sort: '-createdAt',
      depth: 1,
      overrideAccess: false,
    }),
    payload.find({
      collection: 'feed-comments',
      limit: 100,
      sort: 'createdAt',
      depth: 0,
      overrideAccess: false,
    }),
    payload.find({ collection: 'feed-reactions', limit: 200, depth: 0, overrideAccess: false }),
  ])

  const posts = postResult.docs.map((post) => {
    const comments = commentResult.docs.filter((comment) => {
      const postId = typeof comment.post === 'object' ? comment.post.id : comment.post
      return String(postId) === String(post.id)
    })
    const reactions = reactionResult.docs.filter((reaction) => {
      const postId = typeof reaction.post === 'object' ? reaction.post.id : reaction.post
      return String(postId) === String(post.id)
    })
    return {
      id: post.id,
      authorName: post.authorName,
      authorHandle: post.authorHandle,
      content: post.content,
      kind: post.kind,
      rating: post.rating,
      productId: post.productId,
      createdAt: post.createdAt,
      media: Array.isArray(post.media)
        ? post.media.flatMap((item) =>
            typeof item === 'object' && item.url
              ? [{ url: item.url, mimeType: item.mimeType ?? '' }]
              : [],
          )
        : [],
      comments: comments.map((comment) => ({
        id: comment.id,
        authorName: comment.authorName,
        content: comment.content,
        parent: typeof comment.parent === 'object' ? comment.parent?.id : comment.parent,
        createdAt: comment.createdAt,
      })),
      likes: reactions.filter((reaction) => reaction.type === 'like').length,
      saves: reactions.filter((reaction) => reaction.type === 'save').length,
    }
  })
  return Response.json({ posts })
}

export async function POST(request: Request, context: { params: Promise<{ action: string }> }) {
  const { action } = await context.params
  const payload = await getPayload({ config })

  if (action === 'logout') {
    await clearAppSession()
    return Response.json({ ok: true })
  }

  if (action === 'signup') {
    const body = await request.json()
    const displayName = text(body.displayName, 80)
    const handle = text(body.handle, 24).toLowerCase().replace(/^@/, '')
    const email = text(body.email, 160).toLowerCase()
    const password = typeof body.password === 'string' ? body.password : ''
    if (!displayName || !email || password.length < 8 || !/^[a-z0-9._]{3,24}$/.test(handle)) {
      return jsonError('Revise nome, usuário, e-mail e senha (mínimo de 8 caracteres).')
    }
    try {
      await payload.create({
        collection: 'users',
        data: { displayName, handle, email, password },
        overrideAccess: false,
      })
      const result = await payload.login({
        collection: 'users',
        data: { email, password },
        overrideAccess: false,
      })
      if (!result.token)
        return jsonError('Conta criada, mas não foi possível iniciar a sessão.', 500)
      await setAppSession(result.token, result.exp)
      return Response.json({ ok: true })
    } catch {
      return jsonError('Não foi possível criar a conta. E-mail ou usuário podem já estar em uso.')
    }
  }

  if (action === 'login') {
    const body = await request.json()
    const email = text(body.email, 160).toLowerCase()
    const password = typeof body.password === 'string' ? body.password : ''
    try {
      const result = await payload.login({
        collection: 'users',
        data: { email, password },
        overrideAccess: false,
      })
      if (!result.token) return jsonError('Não foi possível iniciar a sessão.', 401)
      await setAppSession(result.token, result.exp)
      return Response.json({ ok: true })
    } catch {
      return jsonError('E-mail ou senha incorretos.', 401)
    }
  }

  const user = await getCurrentAppUser()
  if (!user) return jsonError('Entre na sua conta para continuar.', 401)

  if (action === 'post') {
    const form = await request.formData()
    const content = text(form.get('content'), 2000)
    const kind = text(form.get('kind'), 20)
    const productId = text(form.get('productId'), 80)
    const rating = Number(form.get('rating') || 0)
    if (!content || !kinds.has(kind)) return jsonError('Escreva algo antes de publicar.')
    if (productId && !productIds.has(productId)) return jsonError('Produto inválido.')
    if (kind === 'review' && (!productId || rating < 1 || rating > 5)) {
      return jsonError('Avaliações precisam de um produto e uma nota de 1 a 5.')
    }

    const mediaIds: string[] = []
    for (const entry of form.getAll('media').slice(0, 4)) {
      if (!(entry instanceof File) || entry.size === 0) continue
      if (entry.size > 12 * 1024 * 1024 || !/^(image|video)\//.test(entry.type)) {
        return jsonError('Use imagens ou vídeos de até 12 MB.')
      }
      const buffer = Buffer.from(await entry.arrayBuffer())
      const file: PayloadFile = {
        data: buffer,
        mimetype: entry.type,
        name: entry.name,
        size: entry.size,
      }
      const media = await payload.create({
        collection: 'feed-media',
        data: {
          alt: `Mídia publicada por ${user.displayName}`,
          owner: user.id,
        },
        file,
        user,
        overrideAccess: false,
      })
      mediaIds.push(String(media.id))
    }

    await payload.create({
      collection: 'feed-posts',
      data: {
        author: user.id,
        authorName: String(user.displayName),
        authorHandle: String(user.handle),
        content,
        kind: kind as 'conversation' | 'question' | 'review',
        media: mediaIds,
        productId: productId || undefined,
        rating: kind === 'review' ? rating : undefined,
      },
      user,
      overrideAccess: false,
    })
    return Response.json({ ok: true })
  }

  const body = await request.json()
  const post = text(body.post, 100)
  if (!post) return jsonError('Publicação inválida.')

  const existingPost = await payload.find({
    collection: 'feed-posts',
    where: { id: { equals: post } },
    limit: 1,
    overrideAccess: false,
  })
  if (!existingPost.docs.length) return jsonError('Publicação não encontrada.', 404)

  if (action === 'comment') {
    const content = text(body.content, 800)
    const parent = text(body.parent, 100)
    if (!content) return jsonError('Escreva um comentário.')
    await payload.create({
      collection: 'feed-comments',
      data: {
        post,
        content,
        parent: parent || undefined,
        author: user.id,
        authorName: String(user.displayName),
      },
      user,
      overrideAccess: false,
    })
    return Response.json({ ok: true })
  }

  if (action === 'reaction') {
    const type = body.type === 'save' ? 'save' : 'like'
    const found = await payload.find({
      collection: 'feed-reactions',
      where: {
        and: [
          { post: { equals: post } },
          { user: { equals: user.id } },
          { type: { equals: type } },
        ],
      },
      limit: 1,
      user,
      overrideAccess: false,
    })
    if (found.docs[0]) {
      await payload.delete({
        collection: 'feed-reactions',
        id: found.docs[0].id,
        user,
        overrideAccess: false,
      })
    } else {
      await payload.create({
        collection: 'feed-reactions',
        data: { post, type, user: user.id },
        user,
        overrideAccess: false,
      })
    }
    return Response.json({ ok: true })
  }

  return jsonError('Ação não encontrada.', 404)
}
