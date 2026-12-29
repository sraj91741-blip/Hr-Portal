


function Contact() {
  return (
    <>
      <section className="container py-5">
        <div className="text-center mb-5">
          <h1 className="text-primary">Contact Us</h1>
          <p>We would love to hear from you!</p>
        </div>

        <div className="row g-4">

          <div className="col-md-5">
            <div className="contact-info">
              <h3>Get In Touch</h3>
              <p>Contact our HR team for more information.</p>

              <p><i className="bi bi-envelope"></i> hrportal@gmail.com</p>
              <p><i className="bi bi-telephone"></i> +91 8144579641</p>
              <p><i className="bi bi-geo-alt"></i> Chennai, India</p>
            </div>
          </div>

          <div className="col-md-7">
            <div className="card p-4">
              <h4>Send Us a Message</h4>

              <form onSubmit={e => {
                e.preventDefault();
                alert('Thank you! Your message has been submitted.');
                e.target.reset();
              }}>
                <input
                  className="form-control mb-3"
                  placeholder="Your Name"
                  required
                />

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Your Email"
                  required
                />

                <input
                  className="form-control mb-3"
                  placeholder="Subject"
                  required
                />

                <textarea
                  className="form-control mb-3"
                  rows="5"
                  placeholder="Your Message"
                  required
                />

                <button className="btn btn-primary w-100">
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

     
    </>
  );
}

export default Contact;
