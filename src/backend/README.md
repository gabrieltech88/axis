# Backend .NET

A solução contém a API, Worker, Agent e `Axis.Persistence`. API e Worker compartilham PostgreSQL/PostGIS e requerem a variável `ConnectionStrings__Axis`.

Para executar em desenvolvimento, configure a conexão para o banco local e inicie a aplicação desejada:

```powershell
$env:ConnectionStrings__Axis = "Host=localhost;Port=55432;Database=axis_dev;Username=axis_dev;Password=axis_local_dev_only"
dotnet run --project src/backend/Axis.Api
```

Para executar o Worker, use `dotnet run --project src/backend/Axis.Worker`. O Agent permanece separado e não se conecta a OLTs sem autorização expressa e ambiente de laboratório aprovado.

Veja [Docker Compose local](../../docs/development/DOCKER.md) para iniciar a fundação completa e [PostgreSQL/PostGIS](../../docs/development/DATABASE.md) para aplicar migrations explicitamente.
