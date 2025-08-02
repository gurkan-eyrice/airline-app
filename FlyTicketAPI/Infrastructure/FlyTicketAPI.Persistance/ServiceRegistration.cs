using Microsoft.EntityFrameworkCore;
using FlyTicketAPI.Persistance.Contexts;
using Microsoft.Extensions.DependencyInjection;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using FlyTicketAPI.Application.Repositories;
using FlyTicketAPI.Persistance.Repositories;

namespace FlyTicketAPI.Persistance
{
    public static class ServiceRegistration
    {
        public static void AddPersistenceServices(this IServiceCollection services)
        {
            services.AddDbContext<FlyTicketAPIDbContext>(options =>
                options.UseSqlServer(Configuration.ConnectionString));
            services.AddScoped<IAirlineReadRepository, AirlineReadRepository>();
            services.AddScoped<IAirlineWriteRepository, AirlineWriteRepository>();
            services.AddScoped<IAirportReadRepository, AirportReadRepository>();
            services.AddScoped<IAirportWriteRepository, AirportWriteRepository>();
            services.AddScoped<IBookingReadRepository, BookingReadRepository>();
            services.AddScoped<IBookingWriteRepository, BookingWriteRepository>();
            services.AddScoped<IFlightReadRepository, FlightReadRepository>();
            services.AddScoped<IFlightWriteRepository, FlightWriteRepository>();
            services.AddScoped<ILuggageReadRepository, LuggageReadRepository>();
            services.AddScoped<ILuggageWriteRepository, LuggageWriteRepository>();
            services.AddScoped<IPassengerReadRepository, PassengerReadRepository>();
            services.AddScoped<IPassengerWriteRepository, PassengerWriteRepository>();
            services.AddScoped<ISeatReadRepository, SeatReadRepository>();
            services.AddScoped<ISeatWriteRepository, SeatWriteRepository>();
            services.AddScoped<IUserReadRepository, UserReadRepository>();
            services.AddScoped<IUserWriteRepository, UserWriteRepository>();
        }
    }
}