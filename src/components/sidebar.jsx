
import { NavLink, useNavigate } from 'react-router-dom';

function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', icon: 'bi-speedometer2', path: '/dashboard' },
    { name: 'Departments', icon: 'bi-building', path: '/departments' },
    { name: 'Employees', icon: 'bi-people', path: '/employees' },
    { name: 'Attendance', icon: 'bi-calendar-check', path: '/attendance' },
    { name: 'Leave', icon: 'bi-calendar-minus', path: '/leave' },
    { name: 'Payroll', icon: 'bi-cash-stack', path: '/payroll' },
    { name: 'Recruitment', icon: 'bi-person-plus', path: '/recruitment' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('hrLogin');
    localStorage.removeItem('hrUsername');
    navigate('/login');
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <i className="bi bi-people-fill"></i>
        <h4>HR MANAGEMENT</h4>
      </div>

      <div className="sidebar-menu">
        <p className="menu-title">MAIN MENU</p>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
          >
            <i className={`bi ${item.icon}`}></i>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="sidebar-bottom">
        <button onClick={handleLogout}>
          <i className="bi bi-box-arrow-right"></i>
          Logout
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
