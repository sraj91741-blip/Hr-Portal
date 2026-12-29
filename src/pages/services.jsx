
function Services() {
  const services = [
    {
      title: 'Employee Management',
      desc: 'Manage employee profiles, personal details and job information.',
      icon: 'bi-people-fill',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600'
    },
    {
      title: 'Attendance Management',
      desc: 'Track employee attendance, working hours and daily records.',
      icon: 'bi-calendar-check-fill',
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600'
    },
    {
      title: 'Payroll Management',
      desc: 'Organize salary details, payslips and monthly payroll.',
      icon: 'bi-cash-stack',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600'
    },
    {
      title: 'Recruitment',
      desc: 'Manage job openings, applications and candidate details.',
      icon: 'bi-person-plus-fill',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600'
    },
    {
      title: 'Leave Management',
      desc: 'Handle leave applications, approvals and leave balances.',
      icon: 'bi-calendar2-minus-fill',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600'
    },
    {
      title: 'Training Management',
      desc: 'Organize employee learning, development and training programs.',
      icon: 'bi-mortarboard-fill',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600'
    }
  ];

  return (
    <>
      <section className="service-hero">
        <div className="container text-center">
          <span>WHAT WE OFFER</span>
          <h1>Our HR Services</h1>
          <p>
            Complete HR solutions to manage your workforce
            and grow your organization.
          </p>
        </div>
      </section>

      <section className="container py-5">
        <div className="text-center mb-5">
          <h2>Explore Our Services</h2>
          <p>Smart solutions for modern workplaces.</p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="service-card h-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-img"
                />

                <div className="service-content">
                  <i className={`bi ${service.icon} service-icon`}></i>

                  <h4>{service.title}</h4>

                  <p>{service.desc}</p>

                  <a href="/login" className="service-link">
                    Get Started →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="service-banner">
        <div className="container text-center">
          <h2>Manage Your Workforce Smarter</h2>
          <p>Start managing your HR activities in one platform.</p>
          <a href="/login" className="btn btn-light btn-lg">
            Login Now
          </a>
        </div>
      </section>

      <footer className="hr-footer">
        <h4>HR Management Portal</h4>
        <p>Smart People Management Solutions</p>
        <p>© 2026 HR Portal. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default Services;
