import { articles } from '@/data/articles'
import Article, { articleMetadata, getArticle } from '@/components/Article'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return articles.filter(item => item.category === 'guides').map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  return articleMetadata(getArticle('guides', (await params).slug))
}

export default async function Page({ params }: Props) {
  return <Article item={getArticle('guides', (await params).slug)} />
}
