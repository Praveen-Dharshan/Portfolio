import React from 'react';

const Contact = () => {
  return (
    <section id="get-in-touch" className="py-5 bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center mb-5">
            <h2 className="display-5 fw-bold text-dark mb-3">Get In Touch</h2>
            <p className="lead text-muted mb-4">I am currently available for work. Let's connect and build something amazing together.</p>
            
            {/* Moved Resume Section to Top */}
            <div className="d-flex justify-content-center mb-5">
              <a href="#resume-link-here" target="_blank" rel="noopener noreferrer" className="btn btn-primary rounded-pill px-5 py-3 fw-bold shadow position-relative overflow-hidden transition-hover d-flex align-items-center" style={{ transition: 'all 0.3s ease', background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', border: 'none' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 20px rgba(59, 130, 246, 0.3)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 .5rem 1rem rgba(0,0,0,.15)'; }}>
                 <span style={{ fontSize: '1.2rem', marginRight: '10px' }}>📄</span>
                 View My Resume
              </a>
            </div>
          </div>
        </div>

        <div className="row justify-content-center mb-5">
          <div className="col-lg-9">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="row g-0">
                {/* Contact Information Side */}
                <div className="col-md-5 text-white p-4 p-md-5 d-flex flex-column justify-content-center" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)' }}>
                  <h3 className="h4 fw-bold mb-4 text-white">Contact Information</h3>
                  
                  <div className="d-flex align-items-start mb-4">
                    <div className="bg-white bg-opacity-10 p-3 rounded-circle me-3 d-flex align-items-center justify-content-center">
                      <span className="fs-5">👤</span>
                    </div>
                    <div>
                      <p className="mb-1 text-white-50 small text-uppercase fw-bold letter-spacing-1">Name</p>
                      <p className="mb-0 fw-medium fs-5 text-white">Praveen Dharshan R</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start mb-4">
                    <div className="bg-white bg-opacity-10 p-3 rounded-circle me-3 d-flex align-items-center justify-content-center">
                      <span className="fs-5">📞</span>
                    </div>
                    <div>
                      <p className="mb-1 text-white-50 small text-uppercase fw-bold letter-spacing-1">Contact Number</p>
                      <p className="mb-0 fw-medium fs-5"><a href="tel:+919790371436" className="text-white text-decoration-none">+91 9790371436</a></p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start mb-4">
                    <div className="bg-white bg-opacity-10 p-3 rounded-circle me-3 d-flex align-items-center justify-content-center">
                      <span className="fs-5">✉️</span>
                    </div>
                    <div>
                      <p className="mb-1 text-white-50 small text-uppercase fw-bold letter-spacing-1">Email</p>
                      <p className="mb-0 fw-medium fs-6"><a href="mailto:praveendharshanr@gmail.com" className="text-white text-decoration-none text-break">praveendharshanr@gmail.com</a></p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start mt-4 pt-4 border-top border-white border-opacity-10">
                    <div className="bg-white bg-opacity-10 p-3 rounded-circle me-3 d-flex align-items-center justify-content-center">
                      <span className="fs-5">📍</span>
                    </div>
                    <div>
                      <p className="mb-1 text-white-50 small text-uppercase fw-bold letter-spacing-1">Address</p>
                      <p className="mb-0 fw-medium text-white-75 lh-base">
                        SRV Garden, Near viswas mahal,<br />
                        Periyaipalayam road, Pallipalayam,<br />
                        Thirumurugan Poondi<br />
                        Tiruppur 641-654
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form Side Placeholder */}
                <div className="col-md-7 p-4 p-md-5 bg-white">
                  <h3 className="h4 fw-bold mb-4 text-dark">Send me a message</h3>
                  <form>
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label text-muted fw-semibold">Your Name</label>
                      <input type="text" className="form-control form-control-lg bg-light border-0 focus-ring" id="name" placeholder="John Doe" />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label text-muted fw-semibold">Email Address</label>
                      <input type="email" className="form-control form-control-lg bg-light border-0 focus-ring" id="email" placeholder="john@example.com" />
                    </div>
                    <div className="mb-4">
                      <label htmlFor="message" className="form-label text-muted fw-semibold">Message</label>
                      <textarea className="form-control form-control-lg bg-light border-0 focus-ring" id="message" rows="5" placeholder="How can I help you?"></textarea>
                    </div>
                    <button type="button" className="btn btn-dark btn-lg w-100 rounded-pill fw-bold shadow-sm transition-hover">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
