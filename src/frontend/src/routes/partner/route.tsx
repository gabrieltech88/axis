import { createFileRoute } from '@tanstack/react-router'
import { PartnerLayout } from '@/layouts/partner-layout'

export const Route = createFileRoute('/partner')({
  component: PartnerLayout,
})