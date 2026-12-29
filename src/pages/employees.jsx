
import { useState } from 'react';

function Employees() {
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Arun Kumar', role: 'Developer', dept: 'IT' },
    { id: 2, name: 'Priya', role: 'HR Executive', dept: 'HR' },
    { id: 3, name: 'Rahul', role: 'Accountant', dept: 'Finance' }
  ]);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [dept, setDept] = useState('');

  const addEmployee = (e) => {
    e.preventDefault();

    setEmployees([...employees, {
      id: Date.now(), name, role, dept
    }]);

    setName('');
    setRole('');
    setDept('');
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="container-fluid">
      <h2 className="page-heading">Employee Management</h2>

      <div className="card p-4 mt-4">
        <h5>Add Employee</h5>

        <form onSubmit={addEmployee}>
          <div className="row g-3">
            <div className="col-md-4">
              <input className="form-control"
                placeholder="Employee Name"
                value={name}
                onChange={e => setName(e.target.value)}
                required />
            </div>

            <div className="col-md-4">
              <input className="form-control"
                placeholder="Job Role"
                value={role}
                onChange={e => setRole(e.target.value)}
                required />
            </div>

            <div className="col-md-4">
              <input className="form-control"
                placeholder="Department"
                value={dept}
                onChange={e => setDept(e.target.value)}
                required />
            </div>
          </div>

          <button className="btn btn-primary mt-3">
            Add Employee
          </button>
        </form>
      </div>

      <div className="card p-4 mt-4">
        <h5>Employee List</h5>

        <table className="table table-hover mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Department</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.dept}</td>
                <td>
                  <button className="btn btn-danger btn-sm"
                    onClick={() => deleteEmployee(emp.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Employees;
