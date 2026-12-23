import { getPatternSlugs, getPatternBySlug } from '@/lib/loadPatterns'
import { ogImage } from '@/lib/ogImage'

export const dynamic = 'force-static'

export function generateStaticParams() {
  return getPatternSlugs().map((slug) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = await getPatternBySlug(slug)
  return ogImage(item.title, 'pattern')
}
