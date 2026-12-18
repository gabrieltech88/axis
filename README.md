# Axis

Plataforma de gestão de redes neutras FTTH. O repositório contém a SPA React dos três portais, a API e o Worker .NET, e a fundação local PostgreSQL/PostGIS.

## Desenvolvimento local

Instale o SDK .NET indicado em `global.json`, Node.js 24.24.0 com npm e Docker Engine com Compose v2 ou superior.

Veja [Docker Compose local](docs/development/DOCKER.md) para subir a fundação central e [PostgreSQL/PostGIS](docs/development/DATABASE.md) para configuração e migrations explícitas. Os comandos de cada aplicação também estão documentados em seus READMEs:

- [Backend .NET](src/backend/README.md)
- [Frontend React](src/frontend/README.md)
- [Arquitetura](docs/architecture/ARCHITECTURE.md) e [stack](docs/architecture/STACK.md)
- [Progresso](docs/development/PROGRESS.md)

O Axis Agent é executado separadamente na rede privada da detentora. Não conecte ambientes locais a sistemas ou dados de produção sem autorização expressa.
