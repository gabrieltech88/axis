import { cleanup, render, screen } from '@testing-library/react'
import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router'
import { afterEach, describe, expect, it } from 'vitest'

import { routeTree } from './routeTree.gen'

const portals = [
  {
    path: '/admin',
    portal: 'admin',
    navigationLabel: 'Navegação do portal Administração',
    heading: 'Administração',
  },
  {
    path: '/provider',
    portal: 'provider',
    navigationLabel: 'Navegação do portal Portal do Provedor',
    heading: 'Visão geral',
  },
  {
    path: '/partner',
    portal: 'partner',
    navigationLabel: 'Navegação do portal Portal do Parceiro',
    heading: 'Visão geral',
  },
] as const

afterEach(cleanup)

describe.each(portals)('$portal portal route', ({ path, portal, navigationLabel, heading }) => {
  it('renders the portal identity, accessible navigation, and page heading', async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: [path] }),
    })

    await router.load()
    render(<RouterProvider router={router} />)

    expect(document.querySelector(`[data-portal="${portal}"]`)).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: navigationLabel })).toBeVisible()
    expect(screen.getByRole('heading', { name: heading, level: 1 })).toBeVisible()
  })
})
