using FlyTicketAPI.Domain.Entities.Common;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace FlyTicketAPI.Application.Repositories
{
    public interface IWriteRepository<T> : IRepository<T> where T : BaseEntity
    {
        Task<bool> AddAsync(T model);
        Task<bool> AddRangeAsync(List<T> datas);
        Task<bool> RemoveAsync(int id);
        Task<bool> RemoveRangeAsync(IEnumerable<T> datas);
        Task<bool> UpdateAsync(T model);
        Task<bool> SaveChangesAsync();
    }

}
