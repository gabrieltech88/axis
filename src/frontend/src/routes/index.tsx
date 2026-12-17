import { createFileRoute } from '@tanstack/react-router'
import { ProviderHome } from '@/pages/provider/provider-home'

export const Route = createFileRoute('/')({
  component: ProviderHome,
})