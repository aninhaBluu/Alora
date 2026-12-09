import { AppView } from '../../_elora/app-view'
import { categories } from '../../_elora/data'

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }))
}

export default function Page() {
  return <AppView />
}
