# Testes automatizados

Os testes usam dados e infraestrutura descartáveis; não conecte testes a produção.

## Pré-requisitos

Use o SDK .NET indicado em `global.json`, Node.js 24.24.0, npm e Docker em execução. Em Linux, instale o Chromium com `npx playwright install --with-deps chromium`.

## Backend

```powershell
dotnet test Axis.slnx
```

`Axis.Persistence.Tests` contém testes de configuração/provider e limites entre persistência e processos host, além de teste de integração com PostGIS via Testcontainers. O teste de integração requer Docker Engine ativo e constrói a imagem com `deploy/postgis/Dockerfile`, inicia o banco descartável e o encerra ao terminar. O Compose usa o mesmo Dockerfile.

## Frontend

```powershell
Set-Location src/frontend
npm ci
npm run test
npx playwright install chromium
npm run test:e2e
```

Vitest/jsdom valida o contexto, a navegação acessível e o título de cada portal. Playwright inicia um Vite próprio na porta 4173, que deve estar livre, verifica as rotas diretas dos três portais e navegação do seletor. Os testes usam apenas a fundação visual e não afirmam autenticação ou autorização.

O smoke test pode ser repetido no bundle servido pelo Nginx. Suba o ambiente pelo [Docker Compose](DOCKER.md), abra um terminal em `src/frontend` e execute:

```powershell
$env:PLAYWRIGHT_BASE_URL = 'http://127.0.0.1:8080'
npm run test:e2e
Remove-Item Env:PLAYWRIGHT_BASE_URL
```

Execute também os checks de compilação e análise estática:

```powershell
npm run lint
npm run typecheck
npm run build
```

## CI

Na raiz, execute `python -B .github/scripts/test_validate_pr_report.py` para testar a política de relatórios. Consulte [CI e validação de Pull Requests](CI.md) para os jobs e a rastreabilidade.
