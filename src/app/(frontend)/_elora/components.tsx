'use client'

import { useState, type ReactNode } from 'react'
import { Link, NavLink, useNavigate } from './router-compat'
import { ArrowRight, Check, Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { money, type Product } from './data'
import { cartProducts, useStore } from './store'

export function Button({
  children,
  variant = 'dark',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'dark' | 'light' | 'line'
}) {
  return (
    <button className={`btn btn-${variant} ${className}`} {...props}>
      {children}
    </button>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const [mobile, setMobile] = useState(false)
  const [search, setSearch] = useState(false)
  const navigate = useNavigate()
  const { favorites, cart, toast } = useStore()
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const links = [
    ['/', 'Início'],
    ['/loja', 'Loja'],
    ['/categorias', 'Categorias'],
    ['/descubra', 'Descubra'],
    ['/marcas', 'Marcas'],
    ['/comunidade', 'Comunidade'],
    ['/feed', 'Feed'],
  ]
  return (
    <div className="min-h-screen">
      <div className="announcement">
        Frete grátis acima de R$ 199 <span>·</span> 10% OFF na primeira compra com BEMVINDA10
      </div>
      <header className="header">
        <button
          className="icon-btn mobile-only"
          aria-label="Abrir menu"
          onClick={() => setMobile(true)}
        >
          <Menu />
        </button>
        <Link to="/" className="logo">
          ELORA
        </Link>
        <nav className="desktop-nav">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" aria-label="Buscar" onClick={() => setSearch(true)}>
            <Search />
          </button>
          <Link className="icon-btn desktop-icon" to="/conta" aria-label="Minha conta">
            <User />
          </Link>
          <Link className="icon-btn count-wrap desktop-icon" to="/favoritos" aria-label="Favoritos">
            <Heart />
            <b>{favorites.length}</b>
          </Link>
          <Link className="icon-btn count-wrap" to="/carrinho" aria-label="Carrinho">
            <ShoppingBag />
            <b>{count}</b>
          </Link>
        </div>
      </header>
      {mobile && (
        <div className="mobile-menu">
          <div className="mobile-menu-head">
            <span className="logo">ELORA</span>
            <button className="icon-btn" onClick={() => setMobile(false)}>
              <X />
            </button>
          </div>
          {links.map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setMobile(false)}>
              {label}
              <ArrowRight />
            </Link>
          ))}
          <Link to="/favoritos" onClick={() => setMobile(false)}>
            Favoritos
          </Link>
          <Link to="/conta" onClick={() => setMobile(false)}>
            Minha conta
          </Link>
        </div>
      )}
      {search && (
        <div className="modal-bg" onMouseDown={() => setSearch(false)}>
          <div className="search-modal" onMouseDown={(e) => e.stopPropagation()}>
            <div className="overline">O que você procura?</div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const value = new FormData(e.currentTarget).get('q')
                navigate(`/loja?q=${encodeURIComponent(String(value))}`)
                setSearch(false)
              }}
            >
              <Search />
              <input name="q" autoFocus placeholder="Busque por produto, marca ou categoria" />
              <button>Buscar</button>
            </form>
            <p>Experimente: sérum, maquiagem, cabelos ou MUSA</p>
          </div>
        </div>
      )}
      <main>{children}</main>
      <Footer />
      {toast && (
        <div className="toast">
          <Check /> {toast}
        </div>
      )}
    </div>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="footer-news">
        <div>
          <span className="overline">CARTAS DA ELORA</span>
          <h2>Beleza, sem fórmulas prontas.</h2>
          <p>Novidades, rituais e curadorias no seu e-mail.</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            alert('Cadastro realizado! Bem-vinda à ELORA.')
          }}
        >
          <input required type="email" placeholder="Seu melhor e-mail" />
          <button aria-label="Assinar newsletter">
            <ArrowRight />
          </button>
        </form>
      </div>
      <div className="footer-grid">
        <div>
          <div className="logo">ELORA</div>
          <p>Beleza que combina com você.</p>
          <small>Conteúdo e produtos demonstrativos.</small>
        </div>
        <div>
          <b>Explore</b>
          <Link to="/loja">Loja</Link>
          <Link to="/categorias">Categorias</Link>
          <Link to="/marcas">Marcas</Link>
        </div>
        <div>
          <b>Cuide-se</b>
          <Link to="/descubra">Descubra</Link>
          <Link to="/rotina">Monte sua rotina</Link>
          <Link to="/comunidade">Comunidade</Link>
        </div>
        <div>
          <b>Ajuda</b>
          <Link to="/conta">Minha conta</Link>
          <Link to="/carrinho">Entregas e pedidos</Link>
          <a href="mailto:oi@elora.demo">Fale conosco</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 ELORA. Protótipo demonstrativo.</span>
        <span>Privacidade · Termos · Acessibilidade</span>
      </div>
    </footer>
  )
}

export function ProductCard({ product }: { product: Product }) {
  const { favorites, toggleFavorite, addCart } = useStore()
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/produto/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>
        {product.badge && <span className="badge">{product.badge}</span>}
        <button
          className={`heart ${favorites.includes(product.id) ? 'active' : ''}`}
          onClick={() => toggleFavorite(product.id)}
          aria-label="Favoritar"
        >
          <Heart fill={favorites.includes(product.id) ? 'currentColor' : 'none'} />
        </button>
        <button className="quick-add" onClick={() => addCart(product.id)}>
          Adicionar
        </button>
      </div>
      <Link to={`/produto/${product.id}`} className="product-info">
        <span>{product.brand}</span>
        <h3>{product.name}</h3>
        <div className="rating">
          ★ {product.rating} <small>({product.reviews})</small>
        </div>
        <p>
          {product.oldPrice && <del>{money(product.oldPrice)}</del>}{' '}
          <strong>{money(product.price)}</strong>
        </p>
      </Link>
    </article>
  )
}

export function Empty({
  title,
  text,
  action = 'Explorar produtos',
}: {
  title: string
  text: string
  action?: string
}) {
  return (
    <div className="empty">
      <Heart />
      <h2>{title}</h2>
      <p>{text}</p>
      <Link className="btn btn-dark" to="/loja">
        {action}
      </Link>
    </div>
  )
}

export function OrderSummary({ checkout = false }: { checkout?: boolean }) {
  const { cart } = useStore()
  const items = cartProducts(cart)
  const subtotal = items.reduce((sum, { product, qty }) => sum + product.price * qty, 0)
  const shipping = subtotal >= 199 ? 0 : 18.9
  return (
    <aside className="order-summary">
      <h3>Resumo do pedido</h3>
      {items.map(({ product, qty }) => (
        <div className="summary-item" key={product.id}>
          <img src={product.image} alt="" />
          <span>
            {qty}× {product.name}
          </span>
          <b>{money(product.price * qty)}</b>
        </div>
      ))}
      <div className="summary-line">
        <span>Subtotal</span>
        <b>{money(subtotal)}</b>
      </div>
      <div className="summary-line">
        <span>Frete</span>
        <b>{shipping === 0 ? 'Grátis' : money(shipping)}</b>
      </div>
      <div className="summary-total">
        <span>Total</span>
        <b>{money(subtotal + shipping)}</b>
      </div>
      {!checkout && (
        <Link to="/checkout" className="btn btn-dark full">
          Finalizar pedido <ArrowRight />
        </Link>
      )}
      <small>Ambiente demonstrativo. Nenhuma cobrança será realizada.</small>
    </aside>
  )
}
