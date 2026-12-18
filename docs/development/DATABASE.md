# PostgreSQL e PostGIS

API e Worker compartilham o `AxisDbContext` do projeto `Axis.Persistence`. Configure a conexão pelo ambiente, nunca em `appsettings.json`:

```powershell
$env:ConnectionStrings__Axis = "Host=localhost;Port=5432;Database=axis_dev;Username=axis;Password=<senha-local>"
```

O nome `ConnectionStrings__Axis` mapeia para `ConnectionStrings:Axis`. API e Worker falham explicitamente na inicialização se a configuração estiver ausente. Não use credenciais reais nem conexão de produção durante o desenvolvimento.

## Migrations

Migrations são mantidas em `src/backend/Axis.Persistence/Migrations` e usam a tabela única `public.__EFMigrationsHistory`. Não há entidades funcionais nesta etapa. Para criar uma migration, configure a variável de conexão e execute:

```powershell
dotnet tool restore
dotnet ef migrations add <NomeDaMigration> `
  --project src/backend/Axis.Persistence `
  --startup-project src/backend/Axis.Api `
  --output-dir Migrations
```

Aplicar migrations é uma ação explícita:

```powershell
dotnet ef database update `
  --project src/backend/Axis.Persistence `
  --startup-project src/backend/Axis.Api
```

O Axis não aplica migrations automaticamente ao iniciar. A migration inicial habilita a extensão PostGIS; o banco de desenvolvimento deve usar uma distribuição PostgreSQL que forneça essa extensão.

Os schemas de módulos serão criados conforme os módulos e suas entidades forem implementados. Mapeamentos EF ficam organizados junto ao módulo dono. Schemas organizam objetos do banco e não substituem autorização nem isolamento por empresa.
