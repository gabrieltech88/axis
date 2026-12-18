# Axis — Stack aprovada
| Componente | Tecnologias |
|---|---|
| API | C#/.NET 10 LTS, ASP.NET Core REST, EF Core, ASP.NET Core Identity, FluentValidation, OpenAPI/Scalar, Serilog, OpenTelemetry |
| Web | React, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query/Router, React Hook Form, Zod, Recharts, Lucide React |
| Geo | PostgreSQL/PostGIS, Npgsql/NetTopologySuite, MapLibre GL JS, Terra Draw, GeoJSON |
| Worker | .NET Worker Service, BackgroundService, PeriodicTimer, EF Core, fila durável no PostgreSQL, outbox |
| Agent | .NET Worker Service, SSH.NET quando compatível, HTTPS, System.Text.Json |
| Testes | xUnit, Testcontainers, Vitest, Playwright |
| DevOps | Linux, Docker Compose, Nginx, GitHub Actions, Git Worktree |

Escolher versões compatíveis e fixá-las no momento do bootstrap; não instalar tudo antecipadamente. EF Core/Npgsql/NetTopologySuite usam um `AxisDbContext` central; versões de pacotes ficam fixadas nos projetos. Pendentes: gerenciador JS, provedor de mapas/geocodificação, parser KML/KMZ, mecanismo de sessão, MediatR, protocolo do Agent e armazenamento de anexos. Não adotar dependências extras sem justificativa.
