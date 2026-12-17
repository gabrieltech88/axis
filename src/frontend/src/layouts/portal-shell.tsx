import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'

import axisSymbol from '@/assets/brand/axis-symbol.png'

type PortalShellProps = {
  portal: 'admin' | 'provider' | 'partner'
  title: string
  navigation: ReactNode
  children: ReactNode
}

export function PortalShell({
  portal,
  title,
  navigation,
  children,
}: PortalShellProps) {
  return (
    <div
      data-portal={portal}
      className="flex min-h-svh flex-col bg-background text-foreground md:flex-row"
    >
      {/* Sidebar */}
      <aside className="flex shrink-0 flex-col border-b border-sidebar-border bg-sidebar text-sidebar-foreground md:sticky md:top-0 md:h-svh md:w-64 md:border-r md:border-b-0">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-3 border-b border-sidebar-border px-6 py-5 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <img
            src={axisSymbol}
            alt=""
            className="size-9 object-contain"
          />

          <div>
            <span className="block text-xl font-semibold tracking-tight">
              Axis
            </span>

            <span className="text-xs text-muted-foreground">
              {title}
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <nav
          aria-label={`Navegação do portal ${title}`}
          className="flex-1 space-y-1 overflow-y-auto p-4"
        >
          {navigation}
        </nav>

        {/* Footer */}
        <footer className="border-t border-sidebar-border p-4">
          <span className="text-xs text-muted-foreground">
            Axis · Rede Neutra
          </span>
        </footer>
      </aside>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="flex min-h-16 items-center border-b bg-background px-4 md:px-6">
          <span className="text-sm font-medium">
            {title}
          </span>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}