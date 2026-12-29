
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6">
              <h1>
                Smart HR Management
                <span> Made Simple</span>
              </h1>

              <p>
                Manage your employees, attendance,
                payroll and recruitment in one place.
                Build a better workplace with our HR Portal.
              </p>

              <Link to="/login" className="btn btn-primary btn-lg">
                Get Started
              </Link>

              <Link to="/about" className="btn btn-outline-primary btn-lg ms-2">
                Learn More
              </Link>
            </div>

            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
                className="img-fluid rounded-4"
                alt="HR team working"
              />
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2>Our HR Solutions</h2>
        <p>Everything you need to manage your workforce.</p>

        <div className="row g-4 mt-3">
          {[
            ['bi-people', 'Employee Management'],
            ['bi-calendar-check', 'Attendance Management'],
            ['bi-cash-stack', 'Payroll Management']
          ].map(([icon, title]) => (
            <div className="col-md-4" key={title}>
              <div className="card p-4 h-100">
                <i className={`bi ${icon} fs-1 text-primary`}></i>
                <h5 className="mt-3">{title}</h5>
                <p>Manage your HR activities easily and efficiently.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-dark text-white text-center p-4">
        <h5>HR Management Portal</h5>
        <p>Smart People Management Solutions</p>
        <p>© 2026 HR Portal. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default Home;
