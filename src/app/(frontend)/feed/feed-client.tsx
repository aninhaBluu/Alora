'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Bookmark,
  Camera,
  Check,
  Heart,
  ImagePlus,
  MessageCircle,
  MoreHorizontal,
  Play,
  Send,
  Share2,
  Sparkles,
  Star,
  UserRound,
  Video,
  X,
} from 'lucide-react'
import { money, products } from '../_elora/data'

type User = { id: string | number; displayName: string; handle: string }
type Comment = {
  id: string | number
  authorName: string
  content: string
  parent?: string | number
  createdAt: string
}
type Post = {
  id: string | number
  authorName: string
  authorHandle: string
  content: string
  kind: string
  rating?: number
  productId?: string
  createdAt: string
  media: Array<{ url: string; mimeType: string }>
  comments: Comment[]
  likes: number
  saves: number
}

function timeAgo(date: string) {
  const hours = Math.max(1, Math.round((Date.now() - new Date(date).getTime()) / 3600000))
  return hours < 24 ? `há ${hours}h` : `há ${Math.round(hours / 24)}d`
}

export function FeedClient() {
  const [posts, setPosts] = useState<Post[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [tab, setTab] = useState('for-you')
  const [loading, setLoading] = useState(true)
  const [authOpen, setAuthOpen] = useState(false)
  const [composerOpen, setComposerOpen] = useState(false)
  const [profile, setProfile] = useState<{ name: string; handle: string } | null>(null)
  const [message, setMessage] = useState('')

  const load = useCallback(async () => {
    const [postsResponse, meResponse] = await Promise.all([
      fetch('/feed-api/posts', { cache: 'no-store' }),
      fetch('/feed-api/me', { cache: 'no-store' }),
    ])
    const postsData = await postsResponse.json()
    const meData = await meResponse.json()
    setPosts(postsData.posts ?? [])
    setUser(meData.user ?? null)
    setLoading(false)
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const filtered = useMemo(() => {
    if (tab === 'recent')
      return [...posts].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    if (tab === 'following' && user)
      return posts.filter((post) => post.authorHandle !== user.handle).slice(0, 2)
    return posts
  }, [posts, tab, user])

  const requireUser = (callback: () => void) => {
    if (!user) setAuthOpen(true)
    else callback()
  }

  return (
    <div className="feed-page">
      <section className="feed-hero">
        <div>
          <span className="overline">CONVERSAS</span>
          <h1>Compartilhando emoções</h1>
          <p>Um espaço para trocar descobertas, dúvidas e experiências — sem fórmulas prontas.</p>
        </div>
        <div className="feed-hero-mark">
          <Sparkles />
          <span>
            feito pela
            <br />
            comunidade
          </span>
        </div>
      </section>

      <div className="feed-shell">
        <aside className="feed-left">
          <div className="feed-profile-card">
            <div className="feed-avatar">{user ? user.displayName.charAt(0) : <UserRound />}</div>
            {user ? (
              <>
                <strong>{user.displayName}</strong>
                <span>@{user.handle}</span>
                <button
                  onClick={async () => {
                    await fetch('/feed-api/logout', { method: 'POST' })
                    await load()
                  }}
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <strong>Seu espaço ELORA</strong>
                <span>Entre para publicar, comentar e salvar.</span>
                <button onClick={() => setAuthOpen(true)}>Entrar ou criar conta</button>
              </>
            )}
          </div>
          <div className="feed-guidelines">
            <span className="overline">BOAS CONVERSAS</span>
            <p>
              Compartilhe experiências reais, respeite diferentes rotinas e evite promessas médicas.
            </p>
            <b>
              <Check /> Gentileza é essencial
            </b>
          </div>
        </aside>

        <main className="feed-main">
          <button
            className="feed-composer-trigger"
            onClick={() => requireUser(() => setComposerOpen(true))}
          >
            <span className="feed-avatar small">
              {user?.displayName.charAt(0) ?? <UserRound />}
            </span>
            <span>O que você quer compartilhar?</span>
            <ImagePlus />
          </button>
          <div className="feed-tabs">
            {[
              ['for-you', 'Para você'],
              ['following', 'Seguindo'],
              ['recent', 'Mais recentes'],
            ].map(([value, label]) => (
              <button
                key={value}
                className={tab === value ? 'active' : ''}
                onClick={() => setTab(value)}
              >
                {label}
              </button>
            ))}
          </div>
          {loading ? (
            <div className="feed-loading">
              <span />
              <span />
              <span />
            </div>
          ) : filtered.length ? (
            filtered.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                user={user}
                reload={load}
                requireUser={requireUser}
                openProfile={setProfile}
              />
            ))
          ) : (
            <div className="feed-empty">
              <MessageCircle />
              <h2>A conversa começa com você.</h2>
              <p>Crie a primeira publicação deste espaço.</p>
              <button onClick={() => requireUser(() => setComposerOpen(true))}>
                Começar uma conversa
              </button>
            </div>
          )}
        </main>

        <aside className="feed-right">
          <span className="overline">EM ALTA AGORA</span>
          {[
            'Rotina minimalista',
            'Protetor sem textura',
            'Balm ou batom?',
            'Cabelos no inverno',
          ].map((topic, i) => (
            <div key={topic}>
              <span>0{i + 1}</span>
              <b>{topic}</b>
              <small>{18 + i * 7} conversas</small>
            </div>
          ))}
          <Link href="/loja">
            Explorar produtos da loja <Send />
          </Link>
        </aside>
      </div>

      {authOpen && (
        <AuthModal
          onClose={() => setAuthOpen(false)}
          onSuccess={async () => {
            setAuthOpen(false)
            await load()
            setMessage('Bem-vinda ao Feed ELORA.')
          }}
        />
      )}
      {composerOpen && user && (
        <Composer
          user={user}
          onClose={() => setComposerOpen(false)}
          onSuccess={async () => {
            setComposerOpen(false)
            await load()
            setMessage('Publicação criada com sucesso.')
          }}
        />
      )}
      {profile && (
        <div className="feed-modal-bg" onMouseDown={() => setProfile(null)}>
          <div className="feed-profile-modal" onMouseDown={(e) => e.stopPropagation()}>
            <button className="feed-modal-close" onClick={() => setProfile(null)}>
              <X />
            </button>
            <div className="feed-avatar large">{profile.name.charAt(0)}</div>
            <span className="overline">PERFIL ELORA</span>
            <h2>{profile.name}</h2>
            <p>@{profile.handle}</p>
            <div>
              <b>Cuidados reais, conversas gentis.</b>
              <span>Membro da comunidade ELORA</span>
            </div>
            <button onClick={() => setMessage(`Agora você está seguindo ${profile.name}.`)}>
              Seguir perfil
            </button>
          </div>
        </div>
      )}
      {message && (
        <div className="feed-toast">
          <Check />
          {message}
          <button onClick={() => setMessage('')}>
            <X />
          </button>
        </div>
      )}
    </div>
  )
}

function PostCard({
  post,
  user,
  reload,
  requireUser,
  openProfile,
}: {
  post: Post
  user: User | null
  reload: () => Promise<void>
  requireUser: (callback: () => void) => void
  openProfile: (profile: { name: string; handle: string }) => void
}) {
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [comment, setComment] = useState('')
  const [replyTo, setReplyTo] = useState<Comment | null>(null)
  const [pending, setPending] = useState(false)
  const product = products.find((item) => item.id === post.productId)

  const react = async (type: 'like' | 'save') => {
    setPending(true)
    await fetch('/feed-api/reaction', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ post: post.id, type }),
    })
    await reload()
    setPending(false)
  }
  const submitComment = async () => {
    if (!comment.trim()) return
    setPending(true)
    await fetch('/feed-api/comment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ post: post.id, content: comment, parent: replyTo?.id }),
    })
    setComment('')
    setReplyTo(null)
    await reload()
    setPending(false)
  }
  const share = async () => {
    if (navigator.share)
      await navigator.share({
        title: 'Conversa no Feed ELORA',
        text: post.content,
        url: location.href,
      })
    else await navigator.clipboard.writeText(location.href)
  }

  return (
    <article className="feed-post">
      <header>
        <button
          className="feed-author"
          onClick={() => openProfile({ name: post.authorName, handle: post.authorHandle })}
        >
          <span className="feed-avatar">{post.authorName.charAt(0)}</span>
          <span>
            <b>{post.authorName}</b>
            <small>
              @{post.authorHandle} · {timeAgo(post.createdAt)}
            </small>
          </span>
        </button>
        <span className={`feed-kind ${post.kind}`}>
          {post.kind === 'review'
            ? 'Avaliação'
            : post.kind === 'question'
              ? 'Pergunta'
              : 'Conversa'}
        </span>
        <button aria-label="Mais opções">
          <MoreHorizontal />
        </button>
      </header>
      <div className="feed-post-body">
        {post.kind === 'review' && (
          <div className="feed-stars">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} fill={i < (post.rating ?? 0) ? 'currentColor' : 'none'} />
            ))}
            <span>{post.rating}/5</span>
          </div>
        )}
        <p>{post.content}</p>
        {post.media.length > 0 && (
          <div className={`feed-media-grid count-${post.media.length}`}>
            {post.media.map((media) =>
              media.mimeType.startsWith('video') ? (
                <div key={media.url} className="feed-video">
                  <video controls src={media.url} />
                  <Play />
                </div>
              ) : (
                <img key={media.url} src={media.url} alt="Mídia da publicação" />
              ),
            )}
          </div>
        )}
        {product && (
          <Link href={`/produto/${product.id}`} className="feed-product">
            <img src={product.image} alt="" />
            <span>
              <small>PRODUTO MENCIONADO</small>
              <b>{product.name}</b>
              <em>{product.brand}</em>
            </span>
            <strong>{money(product.price)}</strong>
            <Send />
          </Link>
        )}
      </div>
      <div className="feed-actions">
        <button disabled={pending} onClick={() => requireUser(() => void react('like'))}>
          <Heart /> {post.likes || 'Curtir'}
        </button>
        <button onClick={() => setCommentsOpen(!commentsOpen)}>
          <MessageCircle /> {post.comments.length || 'Comentar'}
        </button>
        <button onClick={() => void share()}>
          <Share2 /> Compartilhar
        </button>
        <button disabled={pending} onClick={() => requireUser(() => void react('save'))}>
          <Bookmark /> Salvar
        </button>
      </div>
      {commentsOpen && (
        <div className="feed-comments">
          {post.comments.map((item) => (
            <div className={item.parent ? 'reply' : ''} key={item.id}>
              <span className="feed-avatar tiny">{item.authorName.charAt(0)}</span>
              <p>
                <b>{item.authorName}</b>
                {item.content}
                <button
                  onClick={() => {
                    setReplyTo(item)
                    setComment(`@${item.authorName} `)
                  }}
                >
                  Responder
                </button>
              </p>
            </div>
          ))}
          {user ? (
            <div className="feed-comment-form">
              {replyTo && (
                <span>
                  Respondendo a {replyTo.authorName}
                  <button onClick={() => setReplyTo(null)}>
                    <X />
                  </button>
                </span>
              )}
              <div>
                <input
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Escreva um comentário..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') void submitComment()
                  }}
                />
                <button disabled={pending || !comment.trim()} onClick={() => void submitComment()}>
                  <Send />
                </button>
              </div>
            </div>
          ) : (
            <button className="feed-signin-note" onClick={() => requireUser(() => {})}>
              Entre para participar da conversa
            </button>
          )}
        </div>
      )}
    </article>
  )
}

function AuthModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPending(true)
    setError('')
    const values = Object.fromEntries(new FormData(event.currentTarget))
    const response = await fetch(`/feed-api/${mode}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    })
    const result = await response.json()
    setPending(false)
    if (!response.ok) setError(result.error)
    else onSuccess()
  }
  return (
    <div className="feed-modal-bg" onMouseDown={onClose}>
      <div className="feed-auth-modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="feed-modal-close" onClick={onClose}>
          <X />
        </button>
        <span className="logo">ELORA</span>
        <span className="overline">FEED</span>
        <h2>{mode === 'login' ? 'Entre na conversa.' : 'Crie seu espaço.'}</h2>
        <p>
          {mode === 'login'
            ? 'Acesse para publicar, comentar e salvar descobertas.'
            : 'Seu perfil é separado do acesso administrativo da loja.'}
        </p>
        <form onSubmit={submit}>
          {mode === 'signup' && (
            <>
              <label>
                Nome
                <input name="displayName" required maxLength={80} />
              </label>
              <label>
                Usuário
                <input
                  name="handle"
                  required
                  placeholder="@seunome"
                  pattern="[a-zA-Z0-9._]{3,24}"
                />
              </label>
            </>
          )}
          <label>
            E-mail
            <input name="email" type="email" required />
          </label>
          <label>
            Senha
            <input name="password" type="password" required minLength={8} />
          </label>
          {error && <div className="feed-error">{error}</div>}
          <button disabled={pending}>
            {pending ? 'Aguarde...' : mode === 'login' ? 'Entrar' : 'Criar conta'}
          </button>
        </form>
        <button
          className="feed-auth-switch"
          onClick={() => {
            setMode(mode === 'login' ? 'signup' : 'login')
            setError('')
          }}
        >
          {mode === 'login' ? 'Ainda não tenho conta' : 'Já tenho uma conta'}
        </button>
      </div>
    </div>
  )
}

function Composer({
  user,
  onClose,
  onSuccess,
}: {
  user: User
  onClose: () => void
  onSuccess: () => void
}) {
  const [kind, setKind] = useState('conversation')
  const [rating, setRating] = useState(0)
  const [files, setFiles] = useState<File[]>([])
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPending(true)
    setError('')
    const form = new FormData(event.currentTarget)
    form.set('kind', kind)
    form.set('rating', String(rating))
    files.forEach((file) => form.append('media', file))
    const response = await fetch('/feed-api/post', { method: 'POST', body: form })
    const result = await response.json()
    setPending(false)
    if (!response.ok) setError(result.error)
    else onSuccess()
  }
  return (
    <div className="feed-modal-bg" onMouseDown={onClose}>
      <div className="feed-composer-modal" onMouseDown={(e) => e.stopPropagation()}>
        <header>
          <div className="feed-author">
            <span className="feed-avatar">{user.displayName.charAt(0)}</span>
            <span>
              <b>{user.displayName}</b>
              <small>@{user.handle}</small>
            </span>
          </div>
          <button onClick={onClose}>
            <X />
          </button>
        </header>
        <form onSubmit={submit}>
          <div className="feed-kind-picker">
            {[
              ['conversation', 'Conversa'],
              ['question', 'Pergunta'],
              ['review', 'Avaliação'],
            ].map(([value, label]) => (
              <button
                type="button"
                className={kind === value ? 'active' : ''}
                onClick={() => setKind(value)}
                key={value}
              >
                {label}
              </button>
            ))}
          </div>
          <textarea
            name="content"
            required
            maxLength={2000}
            placeholder={
              kind === 'question'
                ? 'Qual é a sua dúvida?'
                : kind === 'review'
                  ? 'Como foi sua experiência com o produto?'
                  : 'Compartilhe uma descoberta, experiência ou ideia...'
            }
          />
          {kind === 'review' && (
            <div className="feed-rating-picker">
              <span>Sua nota</span>
              {[1, 2, 3, 4, 5].map((value) => (
                <button type="button" key={value} onClick={() => setRating(value)}>
                  <Star fill={value <= rating ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>
          )}
          <label className="feed-product-select">
            Produto relacionado
            <select name="productId" required={kind === 'review'}>
              <option value="">Nenhum produto</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} · {product.brand}
                </option>
              ))}
            </select>
          </label>
          {files.length > 0 && (
            <div className="feed-file-list">
              {files.map((file) => (
                <span key={file.name}>
                  {file.type.startsWith('video') ? <Video /> : <Camera />}
                  {file.name}
                  <button
                    type="button"
                    onClick={() => setFiles(files.filter((item) => item !== file))}
                  >
                    <X />
                  </button>
                </span>
              ))}
            </div>
          )}
          <input
            ref={inputRef}
            hidden
            type="file"
            accept="image/*,video/*"
            multiple
            onChange={(e) => setFiles(Array.from(e.target.files ?? []).slice(0, 4))}
          />
          <div className="feed-composer-footer">
            <button type="button" onClick={() => inputRef.current?.click()}>
              <ImagePlus /> Foto ou vídeo
            </button>
            <span>{files.length}/4 mídias</span>
            <button className="publish" disabled={pending || (kind === 'review' && rating === 0)}>
              {pending ? 'Publicando...' : 'Publicar'}
            </button>
          </div>
          {error && <div className="feed-error">{error}</div>}
        </form>
      </div>
    </div>
  )
}
