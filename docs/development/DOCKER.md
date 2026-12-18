# Docker Compose local

O Compose sobe a aplicação web, API, Worker e PostgreSQL/PostGIS, com Nginx como único ponto HTTP publicado. O banco, API e Worker compartilham a rede de backend; a SPA tem uma rede separada, e o proxy acessa somente as redes necessárias. Arquivos `.env*` são excluídos do contexto de build. Compose e Testcontainers usam o Dockerfile em `deploy/postgis/`, com base PostgreSQL 17.12 e os pacotes PostGIS fixados. O Axis Agent não faz parte da instalação central: será executado separadamente na rede privada da detentora.

## Iniciar

Na raiz do repositório, copie o exemplo para um arquivo local ignorado pelo Git e suba os serviços:

```powershell
Copy-Item .env.example .env
docker compose config --quiet
docker compose up --build --wait --wait-timeout 120
docker compose ps
```

`.env.example` contém apenas valores fictícios de desenvolvimento. O usuário de bootstrap do PostgreSQL tem privilégios administrativos e é compartilhado pela stack local descartável. Um ambiente de implantação deve definir papéis e credenciais próprios. Ajuste `.env` para valores locais e não use credenciais reais nem dados/serviços de produção.

O Compose aguarda os health checks do banco, API, web e proxy, além da inicialização do Worker. O proxy acompanha a mudança dos endereços dos serviços web e API pelo DNS da rede Docker. Acesse a SPA em `http://localhost:8080` e o health check da API pelo proxy em `http://localhost:8080/health`. As rotas diretas dos portais são `/admin`, `/provider` e `/partner`. PostgreSQL é publicado somente no loopback local pela porta configurada em `AXIS_DB_PORT`, para migrations explícitas e ferramentas de desenvolvimento.

## Migrations

O Compose não aplica migrations automaticamente. Para usar os valores de exemplo em um banco local, configure a conexão no terminal e aplique-as explicitamente:

```powershell
$env:ConnectionStrings__Axis = "Host=127.0.0.1;Port=55432;Database=axis_dev;Username=axis_dev;Password=axis_local_dev_only"
dotnet tool restore
dotnet ef database update `
  --project src/backend/Axis.Persistence `
  --startup-project src/backend/Axis.Api
Remove-Item Env:ConnectionStrings__Axis
```

Ao alterar `AXIS_DB_PORT`, nome, usuário ou senha no `.env`, atualize também a connection string usada no terminal. Veja [PostgreSQL e PostGIS](DATABASE.md) para criar migrations e verificar o histórico.

## Operação e worktrees simultâneas

- `docker compose logs -f axis-api axis-worker axis-database` acompanha os serviços.
- `docker compose down` remove os containers e redes do projeto, preservando o volume de dados.
- `docker compose down --volumes` apaga também os dados locais do banco; use somente quando realmente desejar descartá-los.
- Cada checkout/worktree deve usar nome de projeto Compose, porta HTTP, porta PostgreSQL e volume próprios. Exemplo para uma worktree:

```powershell
docker compose -p axis-ax-found-004 up --build -d
```

Defina `AXIS_HTTP_PORT` e `AXIS_DB_PORT` exclusivos no `.env` de cada worktree. Use um nome de projeto Compose exclusivo com `-p`; ele isola containers, redes e o volume nomeado do banco. Não reutilize o nome de projeto entre instâncias.
