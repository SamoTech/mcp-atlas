import { ogImage } from '@/lib/ogImage'

export const dynamic = 'force-static'

export function GET() {
  return ogImage('MCP Atlas')
}
