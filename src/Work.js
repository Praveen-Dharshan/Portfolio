import React from 'react';

const Work = () => {
  return (
    <section id="recent-work" className="py-5" style={{ backgroundColor: '#f1f5f9' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <h2 className="display-6 fw-bold text-center text-dark mb-5 border-bottom pb-3 border-2 border-primary d-inline-block mx-auto d-table">Professional Experience</h2>

            <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 transition-hover">
              <div className="card-body p-4 p-md-5 position-relative bg-white">
                {/* Abstract left border */}
                <div className="position-absolute start-0 top-0 bottom-0 border-start border-4 border-primary bg-primary" style={{ width: '4px' }}></div>
                
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center ps-3 mb-4">
                  <div>
                    <h3 className="h4 fw-bold text-dark mb-1">Senior Process Executive - Data</h3>
                    <p className="text-primary fw-bold mb-0 fs-5">Cognizant Technology Solutions - Coimbatore</p>
                  </div>
                  <div className="mt-3 mt-md-0 text-md-end flex-shrink-0">
                    <span className="badge bg-light text-dark rounded-pill px-4 py-2 fs-6 mb-2 border border-secondary border-opacity-25 shadow-sm">
                      <i className="bi bi-calendar3 me-2 text-primary"></i>June 2021 - June 2026
                    </span>
                    <p className="text-secondary small fw-semibold mb-0 text-uppercase letter-spacing-1">Non-IT Sector</p>
                  </div>
                </div>

                <div className="ps-0 ps-md-3 mt-4">
                  <ul className="list-unstyled mb-0">
                    <li className="mb-4 d-flex align-items-start bg-light p-3 rounded-3 border-start border-3 border-success">
                      <div className="mt-1 me-3 d-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm" style={{ width: '32px', height: '32px' }}>
                        <span style={{ fontSize: '1.2rem' }}>🔍</span>
                      </div>
                      <span className="text-secondary lh-lg mb-0 text-dark">
                        <strong>Document Extraction & Validation:</strong> Expertise in mortgage and deed document processing, proactively analyzing crucial borrower details (name, address, loan amount, term, interest, etc.) for absolute accuracy.
                      </span>
                    </li>
                    <li className="mb-4 d-flex align-items-start bg-light p-3 rounded-3 border-start border-3 border-info">
                      <div className="mt-1 me-3 d-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm" style={{ width: '32px', height: '32px' }}>
                        <span style={{ fontSize: '1.2rem' }}>📂</span>
                      </div>
                      <span className="text-secondary lh-lg mb-0 text-dark">
                        <strong>Document Indexing pipeline:</strong> Highly experienced in high-volume document indexing (3072, ADC, Foreclosure). Successfully manage workloads, volumes, and strict delivery expectations exactly as per business requirements.
                      </span>
                    </li>
                    <li className="d-flex align-items-start p-3 rounded-3 border border-warning bg-warning bg-opacity-10 position-relative">
                      <div className="mt-1 me-3 d-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm" style={{ width: '32px', height: '32px' }}>
                        <span style={{ fontSize: '1.2rem' }}>🏆</span>
                      </div>
                      <span className="text-dark lh-lg mb-0">
                        <strong>Awards & Recognition:</strong> Honored with both the <strong>"Unicorn"</strong> and <strong>"Spotlight"</strong> awards for maintaining a flawless record of excellence in production metrics and quality assurance.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
