export type Product = {
  id: string
  name: string
  brand: string
  category: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  image: string
  badge?: string
  description: string
  benefits: string[]
  ingredients: string
  use: string
  texture: string
}

const images = [
  'https://images.unsplash.com/photo-1759157403273-2423c0f5718b?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1619927288452-502c5ff5371f?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1760226642568-6b1e12b6d41c?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1664293361176-b3dd16ee6590?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1759157273068-42e6d441f772?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1664293344021-6e960f2df71b?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1760108249194-f9cafd970762?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1664293308907-94044a16f0df?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1759157403692-9a639efdc023?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1645627590046-a957f2989f64?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1664293321354-8cbfa0cb518b?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1664293354612-47f43b09d8c3?auto=format&fit=crop&w=900&q=85',
]

const base = {
  description:
    'Uma fórmula de cuidado diário criada para uma rotina simples, sensorial e consciente.',
  benefits: ['Textura confortável', 'Uso diário', 'Acabamento natural'],
  ingredients:
    'Composição demonstrativa. Consulte a embalagem do fabricante para a lista completa.',
  use: 'Aplique uma pequena quantidade sobre a pele limpa e espalhe suavemente.',
}

export const products: Product[] = [
  {
    ...base,
    id: 'serum-orvalho',
    name: 'Sérum Facial Orvalho',
    brand: 'AURA BOTÂNICA',
    category: 'Skincare',
    price: 89.9,
    oldPrice: 109.9,
    rating: 4.9,
    reviews: 128,
    image: images[0],
    badge: 'Mais amado',
    texture: 'Sérum leve',
  },
  {
    ...base,
    id: 'balm-cor',
    name: 'Balm Cor & Cuidado',
    brand: 'MUSA',
    category: 'Maquiagem',
    price: 49.9,
    rating: 4.7,
    reviews: 84,
    image: images[1],
    badge: 'Novo',
    texture: 'Balm luminoso',
  },
  {
    ...base,
    id: 'oleo-raizes',
    name: 'Óleo Nutritivo Raízes',
    brand: 'SEIVA',
    category: 'Cabelos',
    price: 72,
    rating: 4.8,
    reviews: 96,
    image: images[2],
    texture: 'Óleo seco',
  },
  {
    ...base,
    id: 'bruma-serena',
    name: 'Bruma Hidratante Serena',
    brand: 'ALMA',
    category: 'Skincare',
    price: 64.9,
    rating: 4.6,
    reviews: 52,
    image: images[3],
    texture: 'Bruma fresca',
  },
  {
    ...base,
    id: 'creme-abraco',
    name: 'Creme Corporal Abraço',
    brand: 'CASCA',
    category: 'Corpo e banho',
    price: 58,
    oldPrice: 68,
    rating: 4.9,
    reviews: 142,
    image: images[4],
    badge: '-15%',
    texture: 'Creme aveludado',
  },
  {
    ...base,
    id: 'batom-argila',
    name: 'Batom Cremoso Argila',
    brand: 'MUSA',
    category: 'Maquiagem',
    price: 55.9,
    rating: 4.5,
    reviews: 74,
    image: images[5],
    texture: 'Cremoso',
  },
  {
    ...base,
    id: 'perfume-horizonte',
    name: 'Eau de Parfum Horizonte',
    brand: 'LUME',
    category: 'Perfumes',
    price: 189.9,
    rating: 4.8,
    reviews: 61,
    image: images[6],
    badge: 'Exclusivo',
    texture: 'Amadeirado floral',
  },
  {
    ...base,
    id: 'mascara-nuvem',
    name: 'Máscara Capilar Nuvem',
    brand: 'SEIVA',
    category: 'Cabelos',
    price: 78.9,
    rating: 4.7,
    reviews: 88,
    image: images[7],
    texture: 'Máscara densa',
  },
  {
    ...base,
    id: 'guasha-pedra',
    name: 'Gua Sha Pedra Natural',
    brand: 'RITUAL',
    category: 'Acessórios',
    price: 69,
    rating: 4.6,
    reviews: 45,
    image: images[8],
    texture: 'Pedra polida',
  },
  {
    ...base,
    id: 'oleo-corpo',
    name: 'Óleo Corporal Dourado',
    brand: 'CASCA',
    category: 'Corpo e banho',
    price: 81.9,
    rating: 4.9,
    reviews: 103,
    image: images[9],
    texture: 'Óleo luminoso',
  },
  {
    ...base,
    id: 'protetor-aurora',
    name: 'Protetor Facial Aurora FPS 50',
    brand: 'AURA BOTÂNICA',
    category: 'Skincare',
    price: 92.9,
    rating: 4.8,
    reviews: 117,
    image: images[10],
    badge: 'Favorito',
    texture: 'Fluido invisível',
  },
  {
    ...base,
    id: 'pincel-essencial',
    name: 'Kit Pincéis Essenciais',
    brand: 'RITUAL',
    category: 'Acessórios',
    price: 119,
    rating: 4.7,
    reviews: 39,
    image: images[11],
    texture: 'Fibras macias',
  },
]

export const categories = [
  { name: 'Skincare', slug: 'skincare', image: images[0] },
  { name: 'Maquiagem', slug: 'maquiagem', image: images[5] },
  { name: 'Cabelos', slug: 'cabelos', image: images[7] },
  { name: 'Corpo e banho', slug: 'corpo-e-banho', image: images[9] },
  { name: 'Perfumes', slug: 'perfumes', image: images[6] },
  { name: 'Acessórios', slug: 'acessorios', image: images[8] },
]

export const brands = [
  ['AURA BOTÂNICA', 'Botânicos brasileiros e ciência gentil.'],
  ['MUSA', 'Cor, expressão e fórmulas multifuncionais.'],
  ['SEIVA', 'Cuidado capilar inspirado na força das raízes.'],
  ['ALMA', 'Essenciais sensoriais para desacelerar.'],
  ['CASCA', 'Corpo, banho e presença todos os dias.'],
  ['LUME', 'Fragrâncias autorais para guardar memórias.'],
] as const

export const money = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
