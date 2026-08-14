import React from 'react';
const Contact = () => {
  return (
    <section id="get-in-touch" className="py-5" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center mb-5">
            <h2 className="display-5 fw-bold text-dark mb-3">Get In Touch</h2>
            <p className="lead text-muted mb-4">I am currently available for work. Let's connect and build something amazing together.</p>

            {/* Moved Resume Section to Top */}
            <div className="d-flex justify-content-center mb-5">
              <a href="/Praveen_Dharshan_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary rounded-pill px-5 py-3 fw-bold shadow position-relative overflow-hidden transition-hover d-flex align-items-center" style={{ transition: 'all 0.3s ease', background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', border: 'none' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 20px rgba(59, 130, 246, 0.3)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 .5rem 1rem rgba(0,0,0,.15)'; }}>
                <span style={{ fontSize: '1.2rem', marginRight: '10px' }}></span>
                View My Resume
              </a>
            </div>
          </div>
        </div>

        <div className="row justify-content-center mb-5">
          <div className="col-lg-9">
            {/* The full card has dark background now to cover the white space */}
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden text-white" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)' }}>
              <div className="card-body p-4 p-md-5">
                <h3 className="h4 fw-bold mb-4 text-white">Contact Information</h3>

                {/* 1st line - Name & Contact Number */}
                <div className="row mb-4">
                  <div className="col-md-6 mb-4 mb-md-0">
                    <div className="d-flex align-items-start">
                      <div className="bg-white bg-opacity-10 p-3 rounded-circle me-3 d-flex align-items-center justify-content-center">
                        <span className="fs-5">👤</span>
                      </div>
                      <div>
                        <p className="mb-1 text-white-50 small text-uppercase fw-bold letter-spacing-1">Name</p>
                        <p className="mb-0 fw-medium fs-5 text-white">Praveen Dharshan R</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-white bg-opacity-10 p-3 rounded-circle me-3 d-flex align-items-center justify-content-center">
                        <span className="fs-5">📞</span>
                      </div>
                      <div>
                        <p className="mb-1 text-white-50 small text-uppercase fw-bold letter-spacing-1">Contact Number</p>
                        <p className="mb-0 fw-medium fs-5">
                          <a href="tel:+919790371436" className="text-white text-decoration-none">+91 9790371436</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2nd line - Email & DOB */}
                <div className="row mb-4">
                  <div className="col-md-6 mb-4 mb-md-0">
                    <div className="d-flex align-items-start">
                      <div className="bg-white bg-opacity-10 p-3 rounded-circle me-3 d-flex align-items-center justify-content-center">
                        <span className="fs-5">✉️</span>
                      </div>
                      <div>
                        <p className="mb-1 text-white-50 small text-uppercase fw-bold letter-spacing-1">Email</p>
                        <p className="mb-0 fw-medium fs-6 text-break">
                          <a href="mailto:praveendharshanr@gmail.com" className="text-white text-decoration-none">praveendharshanr@gmail.com</a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-white bg-opacity-10 p-3 rounded-circle me-3 d-flex align-items-center justify-content-center">
                        <span className="fs-5">📅</span>
                      </div>
                      <div>
                        <p className="mb-1 text-white-50 small text-uppercase fw-bold letter-spacing-1">Date of Birth</p>
                        <p className="mb-0 fw-medium fs-5 text-white">24 May 1999</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3rd line - Address */}
                <div className="row">
                  <div className="col-12 mt-2 pt-4 border-top border-white border-opacity-10">
                    <div className="d-flex align-items-start">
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
