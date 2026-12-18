using Axis.Worker;
using Axis.Persistence;

var builder = Host.CreateApplicationBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("Axis")
    ?? throw new InvalidOperationException(
        "Configure the Axis database connection using ConnectionStrings__Axis.");

builder.Services.AddAxisPersistence(connectionString);
builder.Services.AddHostedService<Worker>();

var host = builder.Build();
host.Run();
