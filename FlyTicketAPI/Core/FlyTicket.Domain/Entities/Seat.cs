using FlyTicketAPI.Domain.Entities.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FlightTicket.Entity.Entities
{
    public class Seat : BaseEntity
    {
        public int FlightId { get; set; }
        public string SeatNumber { get; set; }
        public string Class { get; set; }
        public bool IsReserved { get; set; }

        // Navigation Properties
        public Flight Flight { get; set; }
    }
}
