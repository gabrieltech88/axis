using Scalar.AspNetCore;
using Axis.Persistence;

var builder = WebApplication.CreateBuilder(args);

// Services
var connectionString = builder.Configuration.GetConnectionString("Axis")
    ?? throw new InvalidOperationException(
        "Configure the Axis database connection using ConnectionStrings__Axis.");

builder.Services.AddAxisPersistence(connectionString);
builder.Services.AddOpenApi();
builder.Services
    .AddHealthChecks()
    .AddDbContextCheck<AxisDbContext>();
builder.Services.AddProblemDetails();

var app = builder.Build();

// Middleware
app.UseExceptionHandler();

// API documentation
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

// Infrastructure endpoints
app.MapHealthChecks("/health");

app.Run();