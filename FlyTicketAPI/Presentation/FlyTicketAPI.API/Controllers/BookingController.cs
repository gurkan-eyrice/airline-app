using FlightTicket.Entity.Entities;
using FlyTicketAPI.Application.Repositories;
using FlyTicketAPI.Persistance.Repositories;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FlyTicketAPI.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookingController : ControllerBase
    {
        private readonly IBookingReadRepository _bookingReadRepository;
        private readonly IBookingWriteRepository _bookingWriteRepository;

        public BookingController(IBookingReadRepository bookingReadRepository, IBookingWriteRepository bookingWriteRepository)
        {
            _bookingReadRepository = bookingReadRepository;
            _bookingWriteRepository = bookingWriteRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var bookings = await _bookingReadRepository.GetAllAsync();
            return Ok(bookings);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var booking = await _bookingReadRepository.GetByIdAsync(id);
            if (booking == null)
            {
                return NotFound();
            }
            return Ok(booking);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Booking booking)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                booking.CreatedDate = DateTime.UtcNow;
                booking.UpdatedDate = DateTime.UtcNow;

                var result = await _bookingWriteRepository.AddAsync(booking);
                if (!result)
                {
                    return StatusCode(500, "A problem occurred while creating the booking.");
                }

                return CreatedAtAction(nameof(GetById), new { id = booking.Id }, booking);
            }
            catch (Exception ex)
            {
                // Log the exception (you can use a logging framework here)
                Console.WriteLine(ex.Message);
                return StatusCode(500, "An unexpected error occurred.");
            }
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Booking booking)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var existingBooking = await _bookingReadRepository.GetByIdAsync(id);
            if (existingBooking == null)
            {
                return NotFound();
            }

            existingBooking.UserId = booking.UserId;
            existingBooking.FlightId = booking.FlightId;
            existingBooking.BookingDate = booking.BookingDate;
            existingBooking.Status = booking.Status;
            existingBooking.TotalPrice = booking.TotalPrice;
            existingBooking.UpdatedDate = DateTime.UtcNow;

            var result = await _bookingWriteRepository.UpdateAsync(existingBooking);
            if (!result)
            {
                return StatusCode(500, "A problem occurred while updating the airline.");
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _bookingWriteRepository.RemoveAsync(id);
            if (!result)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}