using FlightTicket.Entity.Entities;
using FlyTicketAPI.Application.Repositories;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FlyTicketAPI.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PassengerController : ControllerBase
    {
        private readonly IPassengerReadRepository _passengerReadRepository;
        private readonly IPassengerWriteRepository _passengerWriteRepository;

        public PassengerController(IPassengerReadRepository passengerReadRepository, IPassengerWriteRepository passengerWriteRepository)
        {
            _passengerReadRepository = passengerReadRepository;
            _passengerWriteRepository = passengerWriteRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var passengers = await _passengerReadRepository.GetAllAsync();
            return Ok(passengers);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var passenger = await _passengerReadRepository.GetByIdAsync(id);
            if (passenger == null)
            {
                return NotFound();
            }
            return Ok(passenger);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Passenger passenger)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                passenger.CreatedDate = DateTime.UtcNow;
                passenger.UpdatedDate = DateTime.UtcNow;

                var result = await _passengerWriteRepository.AddAsync(passenger);
                if (!result)
                {
                    return StatusCode(500, "A problem occurred while creating the passenger.");
                }

                return CreatedAtAction(nameof(GetById), new { id = passenger.Id }, passenger);
            }
            catch (Exception ex)
            {
                // Log the exception (you can use a logging framework here)
                Console.WriteLine(ex.Message);
                return StatusCode(500, "An unexpected error occurred.");
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Passenger passenger)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var existingPassenger = await _passengerReadRepository.GetByIdAsync(id);
            if (existingPassenger == null)
            {
                return NotFound();
            }

            existingPassenger.BookingId = passenger.BookingId;
            existingPassenger.FirstName = passenger.FirstName;
            existingPassenger.LastName = passenger.LastName;
            existingPassenger.DateOfBirth = passenger.DateOfBirth;
            existingPassenger.PassportNumber = passenger.PassportNumber;
            existingPassenger.Nationality = passenger.Nationality;
            existingPassenger.UpdatedDate = DateTime.UtcNow;

            var result = await _passengerWriteRepository.UpdateAsync(existingPassenger);
            if (!result)
            {
                return StatusCode(500, "A problem occurred while updating the passenger.");
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _passengerWriteRepository.RemoveAsync(id);
            if (!result)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}
