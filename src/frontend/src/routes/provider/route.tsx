import { createFileRoute } from '@tanstack/react-router'
import { ProviderLayout } from '@/layouts/provider-layout'

export const Route = createFileRoute('/provider')({
  component: ProviderLayout,
})