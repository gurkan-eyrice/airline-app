using FlightTicket.Entity.Entities;
using FlyTicketAPI.Application.Repositories;
using FlyTicketAPI.Persistance.Contexts;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FlyTicketAPI.Persistance.Repositories
{
    public class LuggageWriteRepository : WriteRepository<Luggage>, ILuggageWriteRepository
    {
        public LuggageWriteRepository(FlyTicketAPIDbContext context) : base(context)
        {
        }
    }
}
