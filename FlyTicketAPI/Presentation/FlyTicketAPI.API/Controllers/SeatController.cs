using FlightTicket.Entity.Entities;
using FlyTicketAPI.Application.Repositories;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FlyTicketAPI.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SeatController : ControllerBase
    {
        private readonly ISeatReadRepository _seatReadRepository;
        private readonly ISeatWriteRepository _seatWriteRepository;

        public SeatController(ISeatReadRepository seatReadRepository, ISeatWriteRepository seatWriteRepository)
        {
            _seatReadRepository = seatReadRepository;
            _seatWriteRepository = seatWriteRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var seats = await _seatReadRepository.GetAllAsync();
            return Ok(seats);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var seat = await _seatReadRepository.GetByIdAsync(id);
            if (seat == null)
            {
                return NotFound();
            }
            return Ok(seat);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Seat seat)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                seat.CreatedDate = DateTime.UtcNow;
                seat.UpdatedDate = DateTime.UtcNow;

                var result = await _seatWriteRepository.AddAsync(seat);
                if (!result)
                {
                    return StatusCode(500, "A problem occurred while creating the seat.");
                }

                return CreatedAtAction(nameof(GetById), new { id = seat.Id }, seat);
            }
            catch (Exception ex)
            {
                // Log the exception (you can use a logging framework here)
                Console.WriteLine(ex.Message);
                return StatusCode(500, "An unexpected error occurred.");
            }
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Seat seat)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var existingSeat = await _seatReadRepository.GetByIdAsync(id);
            if (existingSeat == null)
            {
                return NotFound();
            }

            existingSeat.FlightId = seat.FlightId;
            existingSeat.SeatNumber = seat.SeatNumber;
            existingSeat.Class = seat.Class;
            existingSeat.IsReserved = seat.IsReserved;
            existingSeat.UpdatedDate = DateTime.UtcNow;

            var result = await _seatWriteRepository.UpdateAsync(existingSeat);
            if (!result)
            {
                return StatusCode(500, "A problem occurred while updating the seat.");
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _seatWriteRepository.RemoveAsync(id);
            if (!result)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}
