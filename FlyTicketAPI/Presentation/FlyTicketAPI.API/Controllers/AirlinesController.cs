using FlightTicket.Entity.Entities;
using FlyTicketAPI.Application.Repositories;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FlyTicketAPI.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AirlinesController : ControllerBase
    {
        private readonly IAirlineReadRepository _airlineReadRepository;
        private readonly IAirlineWriteRepository _airlineWriteRepository;

        public AirlinesController(IAirlineReadRepository airlineReadRepository, IAirlineWriteRepository airlineWriteRepository)
        {
            _airlineReadRepository = airlineReadRepository;
            _airlineWriteRepository = airlineWriteRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var airlines = await _airlineReadRepository.GetAllAsync();
            return Ok(airlines);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var airline = await _airlineReadRepository.GetByIdAsync(id);
            if (airline == null)
            {
                return NotFound();
            }
            return Ok(airline);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Airline airline)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            airline.CreatedDate = DateTime.UtcNow;
            airline.UpdatedDate = DateTime.UtcNow;

            var result = await _airlineWriteRepository.AddAsync(airline);
            if (!result)
            {
                return StatusCode(500, "A problem occurred while creating the airline.");
            }

            return CreatedAtAction(nameof(GetById), new { id = airline.Id }, airline);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Airline airline)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var existingAirline = await _airlineReadRepository.GetByIdAsync(id);
            if (existingAirline == null)
            {
                return NotFound();
            }

            existingAirline.Name = airline.Name;
            existingAirline.Country = airline.Country;
            existingAirline.IATACode = airline.IATACode;
            existingAirline.UpdatedDate = DateTime.UtcNow;

            var result = await _airlineWriteRepository.UpdateAsync(existingAirline);
            if (!result)
            {
                return StatusCode(500, "A problem occurred while updating the airline.");
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _airlineWriteRepository.RemoveAsync(id);
            if (!result)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}