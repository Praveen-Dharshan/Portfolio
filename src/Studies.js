import React from 'react';

const Studies = () => {
  const educationList = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "KG College of Arts and Science",
      location: "Saravanampatti, Coimbatore",
      badgeOrBatch: "2016 - 2019",
      boardLabel: "University",
      boardValue: "Bharathiar University",
      scoreLabel: "Performance",
      scoreValue: "2nd Class (59% Overall Score)",
      bgColor: "bg-primary",
      textColor: "text-primary"
    },
    {
      degree: "12th Standard (HSC)",
      institution: "Kongu Matriculation Higher Secondary School",
      location: "Uthukuli, Tiruppur",
      //badgeOrBatch: "Higher Secondary",
      badgeOrBatch: "2015 - 2016",
      boardLabel: "Board",
      boardValue: "State Board",
      scoreLabel: "Score (75%)",
      scoreValue: "901 out of 1200",
      bgColor: "bg-success",
      textColor: "text-success"
    },
    {
      degree: "10th Standard (SSLC)",
      institution: "Sri Venkateshwara Vidhayaala Higher Secondary School (S V V HSS)",
      location: "Thasampalayam, Gobi",
      badgeOrBatch: "2013 - 2014",
      boardLabel: "Board",
      boardValue: "State Board",
      scoreLabel: "Score (83%)",
      scoreValue: "415 out of 500",
      bgColor: "bg-info",
      textColor: "text-info"
    }
  ];

  return (
    <section id="case-studies" className="py-5 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h2 className="display-5 fw-bold text-center mb-5 text-dark">Education & Studies</h2>
            
            {educationList.map((edu, index) => (
              <div key={index} className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4 transition-hover">
                <div className="card-body p-4 p-md-5">
                  <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
                    <div>
                      <h3 className={`h4 fw-bold ${edu.textColor} mb-1`}>{edu.degree}</h3>
                      <p className="text-secondary fw-semibold mb-0">{edu.institution}</p>
                    </div>
                    <div className="mt-3 mt-md-0 text-md-end">
                      <span className={`badge ${edu.bgColor} rounded-pill px-3 py-2 fs-6 mb-2 d-inline-block`}>
                        {edu.badgeOrBatch}
                      </span>
                      <p className="text-secondary small mb-0">
                        <i className="bi bi-geo-alt-fill me-1"></i>{edu.location}
                      </p>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-sm-6">
                      <div className="p-3 bg-light rounded-3 h-100 border text-center">
                        <p className="text-muted small mb-1 text-uppercase fw-bold">{edu.boardLabel}</p>
                        <p className="fw-medium text-dark mb-0">{edu.boardValue}</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="p-3 bg-light rounded-3 h-100 border text-center">
                        <p className="text-muted small mb-1 text-uppercase fw-bold">{edu.scoreLabel}</p>
                        <p className="fw-medium text-dark mb-0">{edu.scoreValue}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`${edu.bgColor} pt-1`}></div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Studies;
