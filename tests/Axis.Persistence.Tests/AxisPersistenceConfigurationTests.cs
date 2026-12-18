using Axis.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;
using Microsoft.Extensions.DependencyInjection;
using NetTopologySuite.Geometries;

namespace Axis.Persistence.Tests;

public sealed class AxisPersistenceConfigurationTests
{
    [Fact]
    public void Persistence_uses_Npgsql_and_maps_spatial_types()
    {
        using var services = new ServiceCollection()
            .AddAxisPersistence("Host=localhost;Database=axis;Username=axis;Password=test-only")
            .BuildServiceProvider();
        using var scope = services.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<AxisDbContext>();
        var typeMappingSource = context.GetService<IRelationalTypeMappingSource>();

        Assert.Equal("Npgsql.EntityFrameworkCore.PostgreSQL", context.Database.ProviderName);
        Assert.NotNull(typeMappingSource.FindMapping(typeof(Point)));
    }

    [Fact]
    public void Persistence_does_not_depend_on_host_processes()
    {
        var referencedAssemblies = typeof(AxisDbContext).Assembly
            .GetReferencedAssemblies()
            .Select(assembly => assembly.Name);

        Assert.Empty(referencedAssemblies.Intersect(
            ["Axis.Api", "Axis.Worker", "Axis.Agent"]));
    }
}
