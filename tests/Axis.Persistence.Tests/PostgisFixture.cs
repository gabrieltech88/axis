using DotNet.Testcontainers.Builders;
using DotNet.Testcontainers.Images;
using Testcontainers.PostgreSql;

namespace Axis.Persistence.Tests;

public sealed class PostgisFixture : IAsyncLifetime
{
    private readonly IFutureDockerImage _image = new ImageFromDockerfileBuilder()
        .WithDockerfileDirectory(Path.Combine(AppContext.BaseDirectory, "Postgis"))
        .WithCleanUp(true)
        .Build();

    private PostgreSqlContainer? _container;

    public string ConnectionString => (_container
        ?? throw new InvalidOperationException("The PostGIS fixture has not started."))
        .GetConnectionString();

    public async Task InitializeAsync()
    {
        await _image.CreateAsync();
        _container = new PostgreSqlBuilder(_image)
            .WithDatabase("axis_test")
            .WithUsername("axis_test")
            .WithPassword("local_test_only")
            .Build();

        await _container.StartAsync();
    }

    public async Task DisposeAsync()
    {
        try
        {
            if (_container is not null)
            {
                await _container.DisposeAsync();
            }
        }
        finally
        {
            await _image.DisposeAsync();
        }
    }
}

[CollectionDefinition("PostGIS", DisableParallelization = true)]
public sealed class PostgisCollection : ICollectionFixture<PostgisFixture>
{
}
