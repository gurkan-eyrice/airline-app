using FlyTicketAPI.Application.Repositories;
using FlyTicketAPI.Domain.Entities.Common;
using FlyTicketAPI.Persistance.Contexts;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace FlyTicketAPI.Persistance.Repositories
{
    public class ReadRepository<T> : IReadRepository<T> where T : BaseEntity
    {
        private readonly FlyTicketAPIDbContext _context;

        public ReadRepository(FlyTicketAPIDbContext context)
        {
            _context = context;
        }

        public DbSet<T> Table => _context.Set<T>();

        public IQueryable<T> GetAll(bool tracking = true)
        {
            return tracking ? Table.AsNoTracking() : Table;
        }

        public IQueryable<T> GetWhere(Expression<Func<T, bool>> method, bool tracking = true)
        {
            return tracking ? Table.AsNoTracking().Where(method) : Table.Where(method);
        }

        public async Task<T> GetSingleAsync(Expression<Func<T, bool>> method, bool tracking = true)
        {
            return await (tracking ? Table.AsNoTracking() : Table).SingleOrDefaultAsync(method);
        }

        public async Task<T> GetByIdAsync(int id, bool tracking = true)
        {
            // Use Table.FindAsync instead of IQueryable.FindAsync
            return await Table.FindAsync(id);
        }

        public async Task<List<T>> GetAllAsync()
        {
            return await Table.ToListAsync();
        }
    }
}