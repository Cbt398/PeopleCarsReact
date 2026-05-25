using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PeopleCarsReact.Data
{
    public class CarRepository
    {
        private string _connectionString;
        public CarRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public List<Car> GetByPerson(int personId)
        {
            using var context = new PeopleCarsReactBackendDataContext(_connectionString);
            return context.Cars.Where(c => c.PersonId == personId).ToList();
        }

        public void Add(Car car)
        {
            using var context = new PeopleCarsReactBackendDataContext(_connectionString);
            context.Cars.Add(car);
            context.SaveChanges();
        }

        public void DeleteAllByPerson(int personId)
        {
            using var context = new PeopleCarsReactBackendDataContext(_connectionString);
            var cars = context.Cars.Where(c => c.PersonId == personId).ToList();
            context.Cars.RemoveRange(cars);
            context.SaveChanges();
        }
    }
}
