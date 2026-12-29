
function Footer() {
  return (
    <footer className="hr-footer">
      <div className="container">
        <div className="row g-4">

          <div className="col-md-4">
            <h4>HR MANAGEMENT</h4>
            <p>
              Smart HR solutions for modern organizations.
              Manage employees, attendance and payroll easily.
            </p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5>Contact Information</h5>
            <p><i className="bi bi-envelope"></i> hrportal@gmail.com</p>
            <p><i className="bi bi-telephone"></i> +91 8144579641</p>
            <p><i className="bi bi-geo-alt"></i> Chennai, India</p>

            <div className="footer-social">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-linkedin"></i>
            </div>
          </div>

        </div>

        <hr />

        <div className="text-center">
          <p className="mb-0">
            © 2026 HR Management Portal. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
