using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PeopleCarsReact.Data;
using PeopleCarsReact.Web.Models;

namespace PeopleCarsReact.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CarsController : ControllerBase
    {
        private string _connectionString;
        public CarsController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [HttpGet]
        [Route("getbyperson")]
        public List<Car> GetByPerson(int personId)
        {
            var repo = new CarRepository(_connectionString);
            return repo.GetByPerson(personId);
        }

        [HttpPost]
        [Route("add")]
        public void Add(Car car)
        {
            var repo = new CarRepository(_connectionString);
            repo.Add(car);
        }

        [HttpPost]
        [Route("deleteallbyperson")]
        public void DeleteAllByPerson(DeleteCarsViewModel vm)
        {
            var repo = new CarRepository(_connectionString);
            repo.DeleteAllByPerson(vm.PersonId);
        }
    }
}
