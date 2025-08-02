using FlightTicket.Entity.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FlyTicketAPI.Application.Repositories
{
    public interface IPassengerWriteRepository : IWriteRepository<Passenger>
    {
    }
}
