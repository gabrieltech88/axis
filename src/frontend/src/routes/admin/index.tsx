import { createFileRoute } from '@tanstack/react-router'
import { AdminHome } from '@/pages/admin/admin-home'

export const Route = createFileRoute('/admin/')({
  component: AdminHome,
})