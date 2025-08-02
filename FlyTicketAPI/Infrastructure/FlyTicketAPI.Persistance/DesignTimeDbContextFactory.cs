using FlyTicketAPI.Persistance.Contexts;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Protocols;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FlyTicketAPI.Persistance
{
    public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<FlyTicketAPIDbContext>
    {
        public FlyTicketAPIDbContext CreateDbContext(string[] args)
        {
            DbContextOptionsBuilder<FlyTicketAPIDbContext> dbContextOptionsBuilder = new();
            dbContextOptionsBuilder.UseSqlServer(Configuration.ConnectionString);
            return new(dbContextOptionsBuilder.Options);
        }
    }
}
