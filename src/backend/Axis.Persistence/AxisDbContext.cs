using Microsoft.EntityFrameworkCore;

namespace Axis.Persistence;

public sealed class AxisDbContext(DbContextOptions<AxisDbContext> options) : DbContext(options);
