using FlightTicket.Entity.Entities;
using FlyTicketAPI.Application.Repositories;
using FlyTicketAPI.Persistance.Contexts;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FlyTicketAPI.Persistance.Repositories
{
    public class AirportWriteRepository : WriteRepository<Airport>, IAirportWriteRepository
    {
        public AirportWriteRepository(FlyTicketAPIDbContext context) : base(context)
        {
        }
    }
}
