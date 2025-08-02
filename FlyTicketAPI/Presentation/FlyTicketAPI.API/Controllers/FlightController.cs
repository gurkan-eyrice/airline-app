using FlightTicket.Entity.Entities;
using FlyTicketAPI.Application.Repositories;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FlyTicketAPI.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FlightController : ControllerBase
    {
        private readonly IFlightReadRepository _flightReadRepository;
        private readonly IFlightWriteRepository _flightWriteRepository;

        public FlightController(IFlightReadRepository flightReadRepository, IFlightWriteRepository flightWriteRepository)
        {
            _flightReadRepository = flightReadRepository;
            _flightWriteRepository = flightWriteRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var flights = await _flightReadRepository.GetAllAsync();
            return Ok(flights);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var flight = await _flightReadRepository.GetByIdAsync(id);
            if (flight == null)
            {
                return NotFound();
            }
            return Ok(flight);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Flight flight)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                flight.CreatedDate = DateTime.UtcNow;
                flight.UpdatedDate = DateTime.UtcNow;

                var result = await _flightWriteRepository.AddAsync(flight);
                if (!result)
                {
                    return StatusCode(500, "A problem occurred while creating the flight.");
                }

                return CreatedAtAction(nameof(GetById), new { id = flight.Id }, flight);
            }
            catch (Exception ex)
            {
                // Log the exception (you can use a logging framework here)
                Console.WriteLine(ex.Message);
                return StatusCode(500, "An unexpected error occurred.");
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Flight flight)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var existingFlight = await _flightReadRepository.GetByIdAsync(id);
            if (existingFlight == null)
            {
                return NotFound();
            }

            existingFlight.FlightNumber = flight.FlightNumber;
            existingFlight.Airline = flight.Airline;
            existingFlight.Origin = flight.Origin;
            existingFlight.Destination = flight.Destination;
            existingFlight.DepartureTime = flight.DepartureTime;
            existingFlight.ArrivalTime = flight.ArrivalTime;
            existingFlight.Duration = flight.Duration;
            existingFlight.Capacity = flight.Capacity;
            existingFlight.AvailableSeats = flight.AvailableSeats;
            existingFlight.Price = flight.Price;
            existingFlight.UpdatedDate = DateTime.UtcNow;

            var result = await _flightWriteRepository.UpdateAsync(existingFlight);
            if (!result)
            {
                return StatusCode(500, "A problem occurred while updating the flight.");
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _flightWriteRepository.RemoveAsync(id);
            if (!result)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}
