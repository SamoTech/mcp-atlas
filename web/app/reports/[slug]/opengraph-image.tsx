import { getReportSlugs, getReportBySlug } from '@/lib/loadReports'
import { ogImage } from '@/lib/ogImage'

export const dynamic = 'force-static'

export function generateStaticParams() {
  return getReportSlugs().map((slug) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = await getReportBySlug(slug)
  return ogImage(item.title, 'report')
}
