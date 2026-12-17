import { Link } from '@tanstack/react-router'
import { ArrowRight, ShieldCheck, Network, Building2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import axisSymbol from '@/assets/brand/axis-symbol.png'

function App() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-6xl space-y-10">
        <header className="space-y-4 text-center">
          <img
            src={axisSymbol}
            alt=""
            className="mx-auto size-16 object-contain"
          />

          <h1 className="text-4xl font-semibold tracking-tight">
            Axis
          </h1>

          <p className="text-muted-foreground">
            Plataforma de gestão de redes neutras.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <section
            data-portal="admin"
            className="flex flex-col gap-4 rounded-xl border bg-card p-6"
          >
            <ShieldCheck className="size-8 text-primary" />

            <h2 className="text-xl font-semibold">
              Administração
            </h2>

            <p className="flex-1 text-sm text-muted-foreground">
              Ambiente de administração da plataforma Axis.
            </p>

            <Button asChild className="w-full">
              <Link to="/admin">
                Acessar portal
                <ArrowRight />
              </Link>
            </Button>
          </section>

          <section
            data-portal="provider"
            className="flex flex-col gap-4 rounded-xl border bg-card p-6"
          >
            <Network className="size-8 text-primary" />

            <h2 className="text-xl font-semibold">
              Provedor
            </h2>

            <p className="flex-1 text-sm text-muted-foreground">
              Ambiente de gestão da infraestrutura de rede neutra.
            </p>

            <Button asChild className="w-full">
              <Link to="/provider">
                Acessar portal
                <ArrowRight />
              </Link>
            </Button>
          </section>

          <section
            data-portal="partner"
            className="flex flex-col gap-4 rounded-xl border bg-card p-6"
          >
            <Building2 className="size-8 text-primary" />

            <h2 className="text-xl font-semibold">
              Parceiro
            </h2>

            <p className="flex-1 text-sm text-muted-foreground">
              Ambiente de operação do parceiro de rede neutra.
            </p>

            <Button asChild className="w-full">
              <Link to="/partner">
                Acessar portal
                <ArrowRight />
              </Link>
            </Button>
          </section>
        </div>

        <footer className="text-center text-xs text-muted-foreground">
          Axis · Ambiente de desenvolvimento
        </footer>
      </div>
    </main>
  )
}

export default App