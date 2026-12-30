import { PlanningGuides } from '@/components/Common'
import { meta } from '@/lib/seo'
import { industries } from '@/data/industries'
import PlanBuilder from '@/components/PlanBuilder'

export const metadata = meta(
  'Free 30-day marketing plan',
  'Choose where to start with Google Ads, Meta Ads or SEO. Get a free month of practical tasks based on your business, market and ad budget.',
  '/plan'
)

export default function PlanPage() {
  return <><PlanBuilder industries={industries.map(({ name, slug }) => ({ name, slug }))} /><PlanningGuides /></>
}
