import { AppView } from '../../_elora/app-view'
import { products } from '../../_elora/data'

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }))
}

export default function Page() {
  return <AppView />
}
