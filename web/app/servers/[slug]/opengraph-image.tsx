import { getServerSlugs, getServerBySlug } from '@/lib/loadServers'
import { ogImage } from '@/lib/ogImage'

export const dynamic = 'force-static'

export function generateStaticParams() {
  return getServerSlugs().map((slug) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = await getServerBySlug(slug)
  return ogImage(item.title, 'server')
}
