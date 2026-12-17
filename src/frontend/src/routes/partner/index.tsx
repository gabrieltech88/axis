import { createFileRoute } from '@tanstack/react-router'
import { PartnerHome } from '@/pages/partner/partner-home'

export const Route = createFileRoute('/partner/')({
  component: PartnerHome,
})