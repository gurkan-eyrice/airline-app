using FlyTicketAPI.Domain.Entities.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FlightTicket.Entity.Entities
{
    public class Airline : BaseEntity
    {
        public string Name { get; set; }
        public string Country { get; set; }
        public string IATACode { get; set; }
    }
}
