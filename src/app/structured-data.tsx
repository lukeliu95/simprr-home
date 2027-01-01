import { jsonLd } from '@/lib/discovery'

export function StructuredData({ value }: { value: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(value) }} />
}
