'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from './router-compat'
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import { brands, categories, money, products } from './data'
import { Button, Empty, OrderSummary, ProductCard } from './components'
import { cartProducts, useStore } from './store'
import { PurchasedOrders } from './purchased-orders'

const hero =
  'https://images.unsplash.com/photo-1664293354612-47f43b09d8c3?auto=format&fit=crop&w=1600&q=88'
const homeHero =
  'https://images.unsplash.com/photo-1581182800629-7d90925ad072?auto=format&fit=crop&w=1800&q=88'
const editorial =
  'https://images.unsplash.com/photo-1645627590046-a957f2989f64?auto=format&fit=crop&w=1400&q=88'

function SectionHead({ eyebrow, title, link }: { eyebrow: string; title: string; link?: string }) {
  return (
    <div className="section-head">
      <div>
        <span className="overline">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {link && (
        <Link to={link}>
          Ver todos <ArrowRight />
        </Link>
      )}
    </div>
  )
}

export function Home() {
  return (
    <>
      <section className="hero">
        <img src={homeHero} alt="Retrato editorial de beleza em luz natural" />
        <div className="hero-copy">
          <span className="overline">CURADORIA DE OUTONO</span>
          <h1>
            Beleza que
            <br />
            combina com você.
          </h1>
          <p>Descubra fórmulas, cores e rituais escolhidos para a sua forma única de se cuidar.</p>
          <div>
            <Link className="btn btn-dark" to="/loja">
              Explorar a loja
            </Link>
            <Link className="text-link" to="/descubra">
              Encontre seus produtos <ArrowRight />
            </Link>
          </div>
        </div>
        <span className="photo-credit">Foto: Fleur Kaan / Unsplash</span>
      </section>
      <section className="section">
        <SectionHead
          eyebrow="ENCONTRE O SEU RITUAL"
          title="Escolha por categoria"
          link="/categorias"
        />
        <div className="category-grid">
          {categories.map((category) => (
            <Link to={`/categoria/${category.slug}`} className="category-card" key={category.slug}>
              <img src={category.image} alt="" />
              <div>
                <span>0{categories.indexOf(category) + 1}</span>
                <h3>{category.name}</h3>
                <ArrowRight />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section warm">
        <SectionHead eyebrow="CURADORIA ELORA" title="Os queridinhos do momento" link="/loja" />
        <div className="product-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </section>
      <section className="discovery-banner">
        <div className="discovery-index">03</div>
        <div>
          <span className="overline">SUA BELEZA, SUAS ESCOLHAS</span>
          <h2>Não sabe por onde começar?</h2>
          <p>
            Conte um pouco sobre suas preferências e receba uma seleção feita para o seu momento.
          </p>
          <Link to="/descubra" className="btn btn-light">
            Fazer descoberta <ArrowRight />
          </Link>
        </div>
        <div className="orb">
          <span>leva só</span>
          <strong>2 min</strong>
        </div>
      </section>
      <section className="section brands-home">
        <SectionHead eyebrow="MARCAS QUE ACREDITAMOS" title="Feitas com intenção" link="/marcas" />
        <div className="brand-row">
          {brands.slice(0, 5).map(([name]) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </section>
      <section className="routine-banner">
        <div>
          <span className="overline">PASSO A PASSO</span>
          <h2>
            Monte sua rotina,
            <br />
            do seu jeito.
          </h2>
          <p>
            Combine produtos por etapa, veja o valor total e leve o ritual completo para o carrinho.
          </p>
          <Link className="btn btn-dark" to="/rotina">
            Montar minha rotina
          </Link>
        </div>
        <div className="routine-steps">
          {['Preparar', 'Tratar', 'Hidratar', 'Proteger'].map((step, i) => (
            <span key={step}>
              <b>0{i + 1}</b>
              {step}
            </span>
          ))}
        </div>
      </section>
      <section className="editorial">
        <img src={editorial} alt="Mulher em cenário natural" />
        <div>
          <span className="overline">HISTÓRIAS ELORA · VOL. 01</span>
          <h2>
            O cuidado
            <br />
            mora no tempo.
          </h2>
          <p>Uma pausa, um gesto, uma textura. Autocuidado não precisa ser mais uma tarefa.</p>
          <Link className="text-link" to="/comunidade">
            Conheça as histórias <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="section testimonials">
        <SectionHead
          eyebrow="COMUNIDADE ELORA"
          title="Experiências que inspiram"
          link="/comunidade"
        />
        <div className="quote-grid">
          {[
            [
              '“Encontrei produtos que realmente fazem sentido na minha rotina. A curadoria é linda e muito fácil de navegar.”',
              'Marina, 34',
              'Compra verificada',
            ],
            [
              '“A ferramenta de rotina me ajudou a entender as etapas sem complicar. Virou meu ritual favorito.”',
              'Clara, 27',
              'Compra verificada',
            ],
            [
              '“Gosto de ver diferentes marcas em um lugar que parece próximo, não impessoal.”',
              'Sônia, 52',
              'Membro da comunidade',
            ],
          ].map(([q, n, v]) => (
            <blockquote key={n}>
              <div>★★★★★</div>
              <p>{q}</p>
              <footer>
                <b>{n}</b>
                <span>{v}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </>
  )
}

export function Shop({ fixedCategory }: { fixedCategory?: string }) {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [category, setCategory] = useState(fixedCategory || '')
  const [brand, setBrand] = useState('')
  const [max, setMax] = useState(250)
  const [sort, setSort] = useState('relevance')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const list = useMemo(() => {
    let result = products.filter(
      (p) =>
        (!query ||
          `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(query.toLowerCase())) &&
        (!category || p.category === category) &&
        (!brand || p.brand === brand) &&
        p.price <= max,
    )
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    return result
  }, [query, category, brand, max, sort])
  const filters = (
    <div className="filters">
      <div className="filter-mobile-head">
        <h3>Filtrar produtos</h3>
        <button onClick={() => setFiltersOpen(false)}>
          <X />
        </button>
      </div>
      <label>
        Buscar
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Produto, marca..."
        />
      </label>
      <label>
        Categoria
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          disabled={!!fixedCategory}
        >
          <option value="">Todas</option>
          {categories.map((c) => (
            <option key={c.name}>{c.name}</option>
          ))}
        </select>
      </label>
      <label>
        Marca
        <select value={brand} onChange={(e) => setBrand(e.target.value)}>
          <option value="">Todas</option>
          {brands.map(([b]) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
      <label>
        Preço até <b>{money(max)}</b>
        <input
          type="range"
          min="50"
          max="250"
          step="10"
          value={max}
          onChange={(e) => setMax(Number(e.target.value))}
        />
      </label>
      <label>
        Avaliação
        <div className="rating-options">
          <button className="selected">★ 4 ou mais</button>
          <button>★ 3 ou mais</button>
        </div>
      </label>
      <button
        className="text-link"
        onClick={() => {
          setQuery('')
          setBrand('')
          setMax(250)
          if (!fixedCategory) setCategory('')
        }}
      >
        Limpar filtros
      </button>
    </div>
  )
  return (
    <div className="catalog-page">
      <div className="page-heading">
        <span className="overline">{fixedCategory ? 'CATEGORIA' : 'CURADORIA MULTIMARCAS'}</span>
        <h1>{fixedCategory || 'A loja toda'}</h1>
        <p>
          {fixedCategory
            ? `Descubra nossa seleção de ${fixedCategory.toLowerCase()} para uma rotina que é só sua.`
            : 'Fórmulas, cores e rituais selecionados para diferentes jeitos de se cuidar.'}
        </p>
      </div>
      <div className="catalog-toolbar">
        <button onClick={() => setFiltersOpen(true)}>
          <SlidersHorizontal /> Filtros
        </button>
        <span>{list.length} produtos</span>
        <label>
          Ordenar por{' '}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="relevance">Relevância</option>
            <option value="low">Menor preço</option>
            <option value="high">Maior preço</option>
            <option value="rating">Mais avaliados</option>
          </select>
        </label>
      </div>
      <div className="catalog-layout">
        {filters}
        <div className="catalog-products">
          {list.length ? (
            <div className="product-grid">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <Empty
              title="Nenhum encontro por aqui"
              text="Tente remover algum filtro ou buscar por outro termo."
              action="Ver toda a loja"
            />
          )}
          <button className="btn btn-line load-more">Você viu todos os produtos</button>
        </div>
      </div>
      {filtersOpen && <div className="filter-drawer">{filters}</div>}
    </div>
  )
}

export function Categories() {
  return (
    <div className="section page-section">
      <div className="page-heading left">
        <span className="overline">EXPLORE POR UNIVERSO</span>
        <h1>Categorias</h1>
        <p>Um caminho simples para encontrar o que combina com o seu ritual.</p>
      </div>
      <div className="category-page-grid">
        {categories.map((c, i) => (
          <Link key={c.slug} to={`/categoria/${c.slug}`}>
            <img src={c.image} alt="" />
            <span>0{i + 1}</span>
            <h2>{c.name}</h2>
            <p>
              Descubra a curadoria <ArrowRight />
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function CategoryPage() {
  const { slug } = useParams()
  const category = categories.find((c) => c.slug === slug)
  return category ? <Shop fixedCategory={category.name} /> : <NotFound />
}

export function ProductPage() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('benefits')
  const { addCart, toggleFavorite, favorites } = useStore()
  if (!product) return <NotFound />
  return (
    <div className="product-page">
      <div className="breadcrumbs">
        <Link to="/">Início</Link> / <Link to="/loja">Loja</Link> / {product.name}
      </div>
      <div className="product-detail">
        <div className="gallery">
          <div className="thumbs">
            {[0, 1, 2].map((i) => (
              <button key={i}>
                <img src={product.image} alt="" />
              </button>
            ))}
          </div>
          <div className="main-image">
            <img src={product.image} alt={product.name} />
            <span>Conteúdo demonstrativo</span>
          </div>
        </div>
        <div className="product-copy">
          <span className="overline">{product.brand}</span>
          <h1>{product.name}</h1>
          <div className="rating">
            ★★★★★ <u>{product.reviews} avaliações</u>
          </div>
          <div className="detail-price">
            {money(product.price)} <small>ou 3× de {money(product.price / 3)} sem juros</small>
          </div>
          <p>{product.description}</p>
          <div className="stock">
            <Check /> Em estoque · envio em até 2 dias úteis
          </div>
          <div className="buy-row">
            <div className="quantity">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>
                <Minus />
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>
                <Plus />
              </button>
            </div>
            <Button onClick={() => addCart(product.id, qty)}>Adicionar ao carrinho</Button>
            <button
              className={`favorite-big ${favorites.includes(product.id) ? 'active' : ''}`}
              onClick={() => toggleFavorite(product.id)}
            >
              <Heart />
            </button>
          </div>
          <div className="benefit-row">
            <span>
              <Truck /> Frete grátis acima de R$ 199
            </span>
            <span>
              <ShieldCheck /> Compra segura e protegida
            </span>
          </div>
          <div className="tabs">
            <div>
              {[
                ['benefits', 'Benefícios'],
                ['ingredients', 'Ingredientes'],
                ['use', 'Como usar'],
              ].map(([value, label]) => (
                <button
                  className={tab === value ? 'active' : ''}
                  onClick={() => setTab(value)}
                  key={value}
                >
                  {label}
                </button>
              ))}
            </div>
            <p>
              {tab === 'benefits'
                ? product.benefits.join(' · ')
                : tab === 'ingredients'
                  ? product.ingredients
                  : product.use}
            </p>
          </div>
        </div>
      </div>
      <section className="section related">
        <SectionHead eyebrow="CONTINUE DESCOBRINDO" title="Combina com este cuidado" />
        <div className="product-grid">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
        </div>
      </section>
    </div>
  )
}

export function Discover() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const questions: Array<[string, string[]]> = [
    ['O que você quer descobrir hoje?', ['Skincare', 'Maquiagem', 'Cabelos', 'Um pouco de tudo']],
    [
      'Qual experiência combina mais com você?',
      ['Leve e natural', 'Rica e sensorial', 'Prática e multifuncional', 'Gosto de experimentar'],
    ],
    [
      'Quanto gostaria de investir por produto?',
      ['Até R$ 60', 'De R$ 60 a R$ 100', 'Acima de R$ 100', 'Sem preferência'],
    ],
  ]
  const recommendations = products
    .filter((p) => !answers[0] || answers[0] === 'Um pouco de tudo' || p.category === answers[0])
    .slice(0, 4)
  if (step >= questions.length)
    return (
      <div className="quiz-results section">
        <span className="overline">SUA CURADORIA</span>
        <h1>Escolhas para o seu momento</h1>
        <p>
          Com base nas suas preferências, separamos produtos do catálogo ELORA. Esta seleção não
          representa diagnóstico ou promessa de resultado.
        </p>
        <div className="product-grid">
          {recommendations.map((p) => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
        <Button
          variant="line"
          onClick={() => {
            setStep(0)
            setAnswers({})
          }}
        >
          Refazer descoberta
        </Button>
      </div>
    )
  const [question, options] = questions[step]
  return (
    <div className="quiz-page">
      <div className="quiz-art">
        <img src={hero} alt="" />
        <div>
          <span>DESCUBRA</span>
          <b>Você não cabe em uma fórmula pronta.</b>
        </div>
      </div>
      <div className="quiz-panel">
        <div className="progress">
          <span style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
        </div>
        <span className="overline">
          PERGUNTA {step + 1} DE {questions.length}
        </span>
        <h1>{question}</h1>
        <p>Escolha a opção que mais se aproxima de você.</p>
        <div className="quiz-options">
          {options.map((option) => (
            <button
              className={answers[step] === option ? 'selected' : ''}
              onClick={() => setAnswers({ ...answers, [step]: option })}
              key={option}
            >
              <span>{option}</span>
              {answers[step] === option && <Check />}
            </button>
          ))}
        </div>
        <div className="quiz-nav">
          <button disabled={step === 0} onClick={() => setStep(step - 1)}>
            <ArrowLeft /> Voltar
          </button>
          <Button disabled={!answers[step]} onClick={() => setStep(step + 1)}>
            Continuar <ArrowRight />
          </Button>
        </div>
        <small>Sem diagnósticos. Apenas recomendações baseadas nas suas escolhas.</small>
      </div>
    </div>
  )
}

export function Routine() {
  const { routine, addRoutine, removeRoutine, routineToCart } = useStore()
  const selected = products.filter((p) => routine.includes(p.id))
  const steps = [
    ['01', 'Preparar', products[3]],
    ['02', 'Tratar', products[0]],
    ['03', 'Hidratar', products[4]],
    ['04', 'Proteger', products[10]],
  ] as const
  return (
    <div className="routine-page">
      <div className="page-heading">
        <span className="overline">SEU RITUAL, SUAS REGRAS</span>
        <h1>Monte sua rotina</h1>
        <p>
          Escolha um cuidado por etapa. Você pode trocar, remover ou levar tudo para o carrinho.
        </p>
      </div>
      <div className="routine-builder">
        <div className="routine-list">
          {steps.map(([n, label, product]) => (
            <div
              className={`routine-step ${routine.includes(product.id) ? 'chosen' : ''}`}
              key={label}
            >
              <span>{n}</span>
              <div className="routine-step-copy">
                <small>ETAPA</small>
                <h2>{label}</h2>
                <p>
                  {label === 'Preparar'
                    ? 'Comece com uma base limpa e fresca.'
                    : label === 'Tratar'
                      ? 'Escolha um cuidado para o seu momento.'
                      : label === 'Hidratar'
                        ? 'Conforto e equilíbrio para finalizar.'
                        : 'Proteção é cuidado todos os dias.'}
                </p>
              </div>
              <img src={product.image} alt="" />
              <div>
                <b>{product.name}</b>
                <small>{product.brand}</small>
                <strong>{money(product.price)}</strong>
                {routine.includes(product.id) ? (
                  <button onClick={() => removeRoutine(product.id)}>
                    <Check /> Selecionado
                  </button>
                ) : (
                  <button onClick={() => addRoutine(product.id)}>
                    <Plus /> Adicionar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        <aside className="routine-summary">
          <span className="overline">SUA ROTINA</span>
          <h3>{selected.length} de 4 etapas</h3>
          {selected.map((p) => (
            <div key={p.id}>
              <img src={p.image} alt="" />
              <span>{p.name}</span>
              <button onClick={() => removeRoutine(p.id)}>
                <X />
              </button>
            </div>
          ))}
          {!selected.length && <p>Adicione produtos para visualizar sua rotina.</p>}
          <hr />
          <div className="summary-total">
            <span>Total</span>
            <b>{money(selected.reduce((s, p) => s + p.price, 0))}</b>
          </div>
          <Button disabled={!selected.length} onClick={routineToCart}>
            Adicionar seleção ao carrinho
          </Button>
        </aside>
      </div>
    </div>
  )
}

export function Brands() {
  return (
    <div className="section page-section">
      <div className="page-heading left">
        <span className="overline">NOSSA CURADORIA</span>
        <h1>Marcas com propósito</h1>
        <p>Conheça histórias, fórmulas e diferentes formas de enxergar a beleza.</p>
      </div>
      <div className="brands-grid">
        {brands.map(([name, desc], i) => (
          <Link to={`/loja?q=${encodeURIComponent(name)}`} key={name}>
            <span>0{i + 1}</span>
            <h2>{name}</h2>
            <p>{desc}</p>
            <b>
              Conhecer produtos <ArrowRight />
            </b>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function Community() {
  const [filter, setFilter] = useState('Todos')
  const reviews = [
    [
      'Marina A.',
      'Sérum Facial Orvalho',
      'A textura é muito gostosa e encaixou facilmente na minha rotina.',
      true,
      hero,
    ],
    [
      'Bianca R.',
      'Balm Cor & Cuidado',
      'Cor bonita, aplicação fácil e embalagem que levo para todo lugar.',
      true,
      editorial,
    ],
    [
      'Joana M.',
      'Creme Corporal Abraço',
      'Um momento de pausa no fim do dia. O sensorial é maravilhoso.',
      false,
      products[4].image,
    ],
  ]
  const shown = filter === 'Todos' ? reviews : reviews.filter((r) => r[1] === filter)
  return (
    <div className="community-page">
      <div className="page-heading">
        <span className="overline">BELEZA COMPARTILHADA</span>
        <h1>Comunidade ELORA</h1>
        <p>Experiências reais, diferentes rotinas e descobertas que aproximam.</p>
      </div>
      <div className="community-toolbar">
        <div>
          <button className={filter === 'Todos' ? 'active' : ''} onClick={() => setFilter('Todos')}>
            Todos
          </button>
          {reviews.map((r) => (
            <button key={String(r[1])} onClick={() => setFilter(String(r[1]))}>
              {String(r[1]).split(' ').slice(0, 2).join(' ')}
            </button>
          ))}
        </div>
        <select>
          <option>Mais relevantes</option>
          <option>Mais recentes</option>
        </select>
      </div>
      <div className="community-grid">
        {shown.map(([name, product, text, verified, image]) => (
          <article key={String(name)}>
            <img src={String(image)} alt="Foto compartilhada pela comunidade" />
            <div>
              <span>★★★★★</span>
              {verified && (
                <b>
                  <Check /> Compra verificada
                </b>
              )}
              <p>“{String(text)}”</p>
              <footer>
                <strong>{String(name)}</strong>
                <small>sobre {String(product)}</small>
              </footer>
            </div>
          </article>
        ))}
      </div>
      <div className="share-box">
        <Camera />
        <div>
          <h2>Compartilhe seu ritual</h2>
          <p>Conte sua experiência e ajude outras pessoas a descobrir novos cuidados.</p>
        </div>
        <Button
          onClick={() =>
            alert(
              'Envio de fotos requer integração com serviço de armazenamento. Demonstração aberta com sucesso.',
            )
          }
        >
          Enviar experiência
        </Button>
      </div>
    </div>
  )
}

export function Favorites() {
  const { favorites } = useStore()
  const list = products.filter((p) => favorites.includes(p.id))
  return (
    <div className="section page-section">
      <div className="page-heading left">
        <span className="overline">GUARDADOS PARA VOCÊ</span>
        <h1>Meus favoritos</h1>
        <p>
          {list.length} {list.length === 1 ? 'produto salvo' : 'produtos salvos'}
        </p>
      </div>
      {list.length ? (
        <div className="product-grid">
          {list.map((p) => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
      ) : (
        <Empty
          title="Sua lista está esperando"
          text="Salve os produtos que despertaram sua curiosidade e volte quando quiser."
        />
      )}
    </div>
  )
}

export function Cart() {
  const { cart, updateCart } = useStore()
  const items = cartProducts(cart)
  const [cartTab, setCartTab] = useState<'cart' | 'purchased'>('cart')
  const [coupon, setCoupon] = useState('')
  const [couponMsg, setCouponMsg] = useState('')
  return (
    <div className="cart-page section">
      <div className="page-heading left">
        <span className="overline">SUAS COMPRAS</span>
        <h1>{cartTab === 'cart' ? 'Carrinho' : 'Já comprados'}</h1>
        <p>
          {cartTab === 'cart'
            ? `${items.length} itens escolhidos com carinho.`
            : 'Acompanhe cada etapa até seus produtos chegarem.'}
        </p>
      </div>
      <div className="cart-tabs">
        <button className={cartTab === 'cart' ? 'active' : ''} onClick={() => setCartTab('cart')}>
          Carrinho <span>{items.length}</span>
        </button>
        <button
          className={cartTab === 'purchased' ? 'active' : ''}
          onClick={() => setCartTab('purchased')}
        >
          Comprados e em entrega
        </button>
      </div>
      {cartTab === 'purchased' ? (
        <PurchasedOrders />
      ) : !items.length ? (
        <Empty
          title="Seu carrinho está vazio"
          text="Que tal encontrar um novo cuidado para chamar de seu?"
        />
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(({ product, qty }) => (
              <article key={product.id}>
                <img src={product.image} alt="" />
                <div>
                  <span>{product.brand}</span>
                  <h3>{product.name}</h3>
                  <p>{money(product.price)}</p>
                  <div className="quantity">
                    <button onClick={() => updateCart(product.id, qty - 1)}>
                      <Minus />
                    </button>
                    <span>{qty}</span>
                    <button onClick={() => updateCart(product.id, qty + 1)}>
                      <Plus />
                    </button>
                  </div>
                </div>
                <strong>{money(product.price * qty)}</strong>
                <button className="remove" onClick={() => updateCart(product.id, 0)}>
                  <Trash2 /> Remover
                </button>
              </article>
            ))}
            <Link to="/loja" className="text-link">
              <ArrowLeft /> Continuar comprando
            </Link>
            <div className="coupon">
              <label>Cupom de desconto</label>
              <div>
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Digite seu cupom"
                />
                <button
                  onClick={() =>
                    setCouponMsg(
                      coupon.toUpperCase() === 'BEMVINDA10'
                        ? 'Cupom válido! O desconto será aplicado após identificação.'
                        : 'Cupom não encontrado.',
                    )
                  }
                >
                  Aplicar
                </button>
              </div>
              {couponMsg && <small>{couponMsg}</small>}
            </div>
          </div>
          <OrderSummary />
        </div>
      )}
    </div>
  )
}

export function Checkout() {
  const { cart } = useStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [done, setDone] = useState(false)
  if (!Object.keys(cart).length)
    return (
      <div className="section page-section">
        <Empty
          title="Adicione produtos primeiro"
          text="Seu checkout começa depois de escolher seus favoritos."
        />
      </div>
    )
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (step < 3) setStep(step + 1)
    else setDone(true)
  }
  if (done)
    return (
      <div className="success-page">
        <div>
          <Check />
          <span className="overline">PEDIDO DEMONSTRATIVO</span>
          <h1>Está tudo certo.</h1>
          <p>
            Seu pedido de demonstração <b>#EL2408</b> foi confirmado. Nenhum pagamento foi
            processado.
          </p>
          <Button onClick={() => navigate('/')}>Voltar ao início</Button>
        </div>
      </div>
    )
  return (
    <div className="checkout-page">
      <div className="checkout-head">
        <Link to="/" className="logo">
          ELORA
        </Link>
        <span>Checkout seguro · demonstração</span>
      </div>
      <div className="checkout-progress">
        {['Identificação', 'Entrega', 'Pagamento'].map((label, i) => (
          <span className={step >= i + 1 ? 'active' : ''} key={label}>
            <b>{step > i + 1 ? <Check /> : i + 1}</b>
            {label}
          </span>
        ))}
      </div>
      <div className="checkout-layout">
        <form onSubmit={submit}>
          <span className="overline">ETAPA {step} DE 3</span>
          <h1>
            {step === 1
              ? 'Como podemos te identificar?'
              : step === 2
                ? 'Onde entregamos seu pedido?'
                : 'Como deseja finalizar?'}
          </h1>
          {step === 1 && (
            <div className="form-grid">
              <label className="wide">
                E-mail
                <input required type="email" placeholder="voce@email.com" />
              </label>
              <label>
                Nome
                <input required />
              </label>
              <label>
                Sobrenome
                <input required />
              </label>
              <label className="wide">
                CPF demonstrativo
                <input required pattern="[0-9]{11}" placeholder="Somente números" />
              </label>
            </div>
          )}
          {step === 2 && (
            <div className="form-grid">
              <label>
                CEP
                <input required pattern="[0-9]{8}" placeholder="00000000" />
              </label>
              <label>
                Estado
                <select required>
                  <option value="">Selecione</option>
                  <option>SP</option>
                  <option>RJ</option>
                  <option>MG</option>
                </select>
              </label>
              <label className="wide">
                Endereço
                <input required />
              </label>
              <label>
                Número
                <input required />
              </label>
              <label>
                Complemento
                <input />
              </label>
              <div className="shipping-option wide">
                <input type="radio" checked readOnly />
                <Truck />
                <span>
                  <b>Entrega padrão</b>
                  <small>3 a 6 dias úteis</small>
                </span>
                <strong>Calculado no resumo</strong>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="payment-demo">
              <ShieldCheck />
              <h3>Pagamento demonstrativo</h3>
              <p>
                Este protótipo não coleta dados financeiros. Em uma loja publicada, a etapa seria
                conectada a um provedor de pagamentos seguro.
              </p>
              <label>
                <input type="checkbox" required /> Confirmo que entendi que este é um pedido
                fictício.
              </label>
            </div>
          )}
          <div className="checkout-buttons">
            {step > 1 && (
              <Button type="button" variant="line" onClick={() => setStep(step - 1)}>
                Voltar
              </Button>
            )}
            <Button type="submit">
              {step === 3 ? 'Confirmar pedido demonstrativo' : 'Continuar'} <ArrowRight />
            </Button>
          </div>
        </form>
        <OrderSummary checkout />
      </div>
    </div>
  )
}

export function Account() {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login')
  const [message, setMessage] = useState('')
  return (
    <div className="account-page">
      <div className="account-art">
        <img src={editorial} alt="" />
        <div>
          <span className="logo">ELORA</span>
          <h2>
            Seu espaço,
            <br />
            seu ritmo.
          </h2>
          <p>Acompanhe pedidos, preferências e tudo o que você salvou.</p>
        </div>
      </div>
      <div className="account-form">
        <Link to="/" className="back">
          <ArrowLeft /> Voltar à loja
        </Link>
        <span className="overline">MINHA CONTA</span>
        <h1>
          {mode === 'login'
            ? 'Que bom ter você aqui.'
            : mode === 'signup'
              ? 'Crie seu espaço ELORA.'
              : 'Recupere seu acesso.'}
        </h1>
        <p>
          {mode === 'forgot'
            ? 'Enviaremos as instruções para o seu e-mail.'
            : 'Entre para continuar sua experiência.'}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setMessage(
              mode === 'forgot'
                ? 'Instruções enviadas no modo demonstrativo.'
                : 'Acesso demonstrativo realizado com sucesso.',
            )
          }}
        >
          {mode === 'signup' && (
            <label>
              Nome completo
              <input required />
            </label>
          )}
          <label>
            E-mail
            <input type="email" required />
          </label>
          {mode !== 'forgot' && (
            <label>
              Senha
              <input type="password" minLength={6} required />
            </label>
          )}
          <Button className="full">
            {mode === 'login' ? 'Entrar' : mode === 'signup' ? 'Criar conta' : 'Enviar instruções'}
          </Button>
          {message && (
            <div className="form-success">
              <Check /> {message}
            </div>
          )}
        </form>
        {mode === 'login' && (
          <button className="simple" onClick={() => setMode('forgot')}>
            Esqueci minha senha
          </button>
        )}
        <hr />
        <p>
          {mode === 'signup' ? 'Já tem uma conta?' : 'Ainda não tem uma conta?'}{' '}
          <button
            className="simple"
            onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
          >
            {mode === 'signup' ? 'Entrar' : 'Cadastre-se'}
          </button>
        </p>
        <small>
          Conta demonstrativa. A autenticação real requer integração com um serviço seguro.
        </small>
      </div>
    </div>
  )
}

export function NotFound() {
  return (
    <div className="empty not-found">
      <span>404</span>
      <h1>Essa página saiu para se cuidar.</h1>
      <p>Mas você pode continuar descobrindo por aqui.</p>
      <Link className="btn btn-dark" to="/">
        Voltar ao início
      </Link>
    </div>
  )
}
