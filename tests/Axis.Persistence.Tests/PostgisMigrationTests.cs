using Axis.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace Axis.Persistence.Tests;

[Collection("PostGIS")]
public sealed class PostgisMigrationTests(PostgisFixture fixture)
{
    [Fact]
    public async Task Explicit_migration_enables_PostGIS_and_records_history()
    {
        await using var services = new ServiceCollection()
            .AddAxisPersistence(fixture.ConnectionString)
            .BuildServiceProvider();
        await using var scope = services.CreateAsyncScope();
        var context = scope.ServiceProvider.GetRequiredService<AxisDbContext>();

        await context.Database.MigrateAsync();

        var appliedMigrations = await context.Database.GetAppliedMigrationsAsync();
        Assert.Contains(
            appliedMigrations,
            migration => migration.EndsWith("_EnablePostgis", StringComparison.Ordinal));

        var connection = context.Database.GetDbConnection();
        await connection.OpenAsync();

        await using var postgisCommand = connection.CreateCommand();
        postgisCommand.CommandText = "SELECT PostGIS_Full_Version()";
        var postgisVersion = (string?)await postgisCommand.ExecuteScalarAsync();

        Assert.NotNull(postgisVersion);
        Assert.True(postgisVersion.Contains("POSTGIS=", StringComparison.OrdinalIgnoreCase));

        await using var historyCommand = connection.CreateCommand();
        historyCommand.CommandText = "SELECT to_regclass('public.\"__EFMigrationsHistory\"') IS NOT NULL";
        Assert.True((bool)(await historyCommand.ExecuteScalarAsync())!);
    }
}
