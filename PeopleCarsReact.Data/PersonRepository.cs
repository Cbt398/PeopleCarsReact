using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;

namespace PeopleCarsReact.Data
{
    public class PersonRepository
    {
        
     
        private string _connectionString;
        public PersonRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public List<Person> GetAll()
        {
            using var context = new PeopleCarsReactBackendDataContext(_connectionString);
            return context.People.Include(p => p.Cars).ToList();
        }

        public Person Get(int id)
        {
            using var context = new PeopleCarsReactBackendDataContext(_connectionString);
            return context.People.Include(p => p.Cars)
                                 .FirstOrDefault(p => p.Id == id);
        }

        public void Add(Person person)
        {
            using var context = new PeopleCarsReactBackendDataContext(_connectionString);
            context.People.Add(person);
            context.SaveChanges();
        }
    }
}
