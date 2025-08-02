using FlightTicket.Entity.Entities;
using FlyTicketAPI.Application.Repositories;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FlyTicketAPI.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LuggageController : ControllerBase
    {
        private readonly ILuggageReadRepository _luggageReadRepository;
        private readonly ILuggageWriteRepository _luggageWriteRepository;

        public LuggageController(ILuggageReadRepository luggageReadRepository, ILuggageWriteRepository luggageWriteRepository)
        {
            _luggageReadRepository = luggageReadRepository;
            _luggageWriteRepository = luggageWriteRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var luggages = await _luggageReadRepository.GetAllAsync();
            return Ok(luggages);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var luggage = await _luggageReadRepository.GetByIdAsync(id);
            if (luggage == null)
            {
                return NotFound();
            }
            return Ok(luggage);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Luggage luggage)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                luggage.CreatedDate = DateTime.UtcNow;
                luggage.UpdatedDate = DateTime.UtcNow;

                var result = await _luggageWriteRepository.AddAsync(luggage);
                if (!result)
                {
                    return StatusCode(500, "A problem occurred while creating the luggage.");
                }

                return CreatedAtAction(nameof(GetById), new { id = luggage.Id }, luggage);
            }
            catch (Exception ex)
            {
                // Log the exception (you can use a logging framework here)
                Console.WriteLine(ex.Message);
                return StatusCode(500, "An unexpected error occurred.");
            }
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Luggage luggage)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var existingLuggage = await _luggageReadRepository.GetByIdAsync(id);
            if (existingLuggage == null)
            {
                return NotFound();
            }

            existingLuggage.PassengerId = luggage.PassengerId;
            existingLuggage.Weight = luggage.Weight;
            existingLuggage.LuggageType = luggage.LuggageType;
            existingLuggage.Price = luggage.Price;
            existingLuggage.UpdatedDate = DateTime.UtcNow;

            var result = await _luggageWriteRepository.UpdateAsync(existingLuggage);
            if (!result)
            {
                return StatusCode(500, "A problem occurred while updating the luggage.");
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _luggageWriteRepository.RemoveAsync(id);
            if (!result)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}
