using FlightTicket.Entity.Entities;
using FlyTicketAPI.Application.Repositories;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FlyTicketAPI.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AirportController : ControllerBase
    {
        private readonly IAirportReadRepository _airportReadRepository;
        private readonly IAirportWriteRepository _airportWriteRepository;

        public AirportController(IAirportReadRepository airportReadRepository, IAirportWriteRepository airportWriteRepository)
        {
            _airportReadRepository = airportReadRepository;
            _airportWriteRepository = airportWriteRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var airports = await _airportReadRepository.GetAllAsync();
            return Ok(airports);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var airport = await _airportReadRepository.GetByIdAsync(id);
            if (airport == null)
            {
                return NotFound();
            }
            return Ok(airport);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Airport airport)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                airport.CreatedDate = DateTime.UtcNow;
                airport.UpdatedDate = DateTime.UtcNow;

                var result = await _airportWriteRepository.AddAsync(airport);
                if (!result)
                {
                    return StatusCode(500, "A problem occurred while creating the airport.");
                }

                return CreatedAtAction(nameof(GetById), new { id = airport.Id }, airport);
            }
            catch (Exception ex)
            {
                // Log the exception (you can use a logging framework here)
                Console.WriteLine(ex.Message);
                return StatusCode(500, "An unexpected error occurred.");
            }
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Airport airport)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var existingAirport = await _airportReadRepository.GetByIdAsync(id);
            if (existingAirport == null)
            {
                return NotFound();
            }

            existingAirport.Name = airport.Name;
            existingAirport.City = airport.City;
            existingAirport.Country = airport.Country;
            existingAirport.IATACode = airport.IATACode;
            existingAirport.UpdatedDate = DateTime.UtcNow;

            var result = await _airportWriteRepository.UpdateAsync(existingAirport);
            if (!result)
            {
                return StatusCode(500, "A problem occurred while updating the airline.");
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _airportWriteRepository.RemoveAsync(id);
            if (!result)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}