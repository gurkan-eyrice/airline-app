using FlyTicketAPI.Domain.Entities.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FlightTicket.Entity.Entities
{
    public class Luggage : BaseEntity
    {
        public int PassengerId { get; set; }
        public decimal Weight { get; set; }
        public string LuggageType { get; set; }
        public decimal Price { get; set; }

        // Navigation Properties
        public Passenger Passenger { get; set; }
    }
}
