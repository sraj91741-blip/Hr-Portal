
function Dashboard() {
  const stats = [
    { title: 'Total Employees', value: '250', icon: 'bi-people', color: 'blue' },
    { title: 'Present Today', value: '218', icon: 'bi-person-check', color: 'green' },
    { title: 'On Leave', value: '18', icon: 'bi-calendar-x', color: 'orange' },
    { title: 'Open Positions', value: '12', icon: 'bi-briefcase', color: 'purple' }
  ];

  return (
    <div className="container-fluid">
      <h2 className="page-heading">Dashboard</h2>
      <p>Welcome to HR Management Portal!</p>

      <div className="row g-4 mt-2">
        {stats.map((item, index) => (
          <div className="col-md-6 col-xl-3" key={index}>
            <div className="stat-card">
              <div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
              </div>
              <i className={`bi ${item.icon} ${item.color}`}></i>
            </div>
          </div>
        ))}
      </div>

      <div className="card mt-4 p-4">
        <h5>Recent Activities</h5>
        <table className="table mt-3">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Arun Kumar</td>
              <td>IT</td>
              <td><span className="badge bg-success">Present</span></td>
            </tr>
            <tr>
              <td>Priya</td>
              <td>HR</td>
              <td><span className="badge bg-warning">On Leave</span></td>
            </tr>
            <tr>
              <td>Rahul</td>
              <td>Finance</td>
              <td><span className="badge bg-success">Present</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
