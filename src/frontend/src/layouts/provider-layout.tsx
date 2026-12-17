import { Link, Outlet } from '@tanstack/react-router'
import { LayoutDashboard } from 'lucide-react'

import { PortalShell } from '@/layouts/portal-shell'

export function ProviderLayout() {
  return (
    <PortalShell
      portal="provider"
      title="Portal do Provedor"
      navigation={
        <Link
          to="/provider"
          className="flex items-center gap-3 rounded-lg bg-sidebar-accent px-3 py-2 text-sm font-medium text-primary"
        >
          <LayoutDashboard size={18} />
          Visão geral
        </Link>
      }
    >
      <Outlet />
    </PortalShell>
  )
}