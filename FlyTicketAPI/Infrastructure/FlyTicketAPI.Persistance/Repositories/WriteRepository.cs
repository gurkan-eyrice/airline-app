using FlyTicketAPI.Application.Repositories;
using FlyTicketAPI.Domain.Entities.Common;
using FlyTicketAPI.Persistance.Contexts;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace FlyTicketAPI.Persistance.Repositories
{
    public class WriteRepository<T> : IWriteRepository<T> where T : BaseEntity
    {
        private readonly FlyTicketAPIDbContext _context;

        public WriteRepository(FlyTicketAPIDbContext context)
        {
            _context = context;
        }

        public DbSet<T> Table => _context.Set<T>();

        public async Task<bool> AddAsync(T model)
        {
            await Table.AddAsync(model);
            return await SaveChangesAsync();
        }

        public async Task<bool> AddRangeAsync(List<T> datas)
        {
            await Table.AddRangeAsync(datas);
            return await SaveChangesAsync();
        }

        public async Task<bool> RemoveAsync(int id)
        {
            var entity = await Table.FindAsync(id);
            if (entity == null)
            {
                return false;
            }

            Table.Remove(entity);
            return await SaveChangesAsync();
        }

        public async Task<bool> RemoveRangeAsync(IEnumerable<T> datas)
        {
            Table.RemoveRange(datas);
            return await SaveChangesAsync();
        }

        public async Task<bool> UpdateAsync(T model)
        {
            var existingEntity = await Table.FindAsync(model.Id);
            if (existingEntity == null)
            {
                return false;
            }

            _context.Entry(existingEntity).CurrentValues.SetValues(model);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> SaveChangesAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }
    }

}
