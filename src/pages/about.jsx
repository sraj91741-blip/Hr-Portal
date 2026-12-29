
function About() {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-md-6">
              <span className="about-tag">ABOUT OUR COMPANY</span>
              <h1>Building Better Workplaces Through Smart HR</h1>
              <p>
                We provide smart HR solutions to help organizations
                manage employees, improve productivity and build
                successful teams.
              </p>
              <a href="/services" className="btn btn-primary btn-lg">
                Explore Services
              </a>
            </div>

            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
                className="about-img"
                alt="Our team"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="text-center mb-5">
          <h2>Who We Are</h2>
          <p>Creating a better employee management experience.</p>
        </div>

        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900"
              className="about-img"
              alt="Team collaboration"
            />
          </div>

          <div className="col-md-6">
            <h3>Human Resources Made Easy</h3>
            <p>
              Our HR Management Portal brings all important
              employee activities into one platform.
            </p>
            <p>
              From employee records to attendance, payroll,
              recruitment and leave management, everything
              can be organized efficiently.
            </p>
          </div>
        </div>
      </section>

      <section className="mission-section py-5">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="about-card">
                <i className="bi bi-bullseye"></i>
                <h4>Our Mission</h4>
                <p>Make HR operations simple and efficient.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="about-card">
                <i className="bi bi-eye"></i>
                <h4>Our Vision</h4>
                <p>Create productive and successful workplaces.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="about-card">
                <i className="bi bi-heart"></i>
                <h4>Our Values</h4>
                <p>Trust, teamwork, innovation and commitment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <h2>Why Choose Our HR Portal?</h2>
            <p>Everything your organization needs in one place.</p>
            <ul className="choose-list">
              <li>Easy Employee Management</li>
              <li>Simple Attendance Tracking</li>
              <li>Efficient Payroll Management</li>
              <li>Quick Leave Approval</li>
              <li>Smart Recruitment Process</li>
            </ul>
          </div>

          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900"
              className="about-img"
              alt="Business meeting"
            />
          </div>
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

export default About;
