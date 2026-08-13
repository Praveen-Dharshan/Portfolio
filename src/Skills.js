import React from 'react';

export default function Skills() {
    const skillsData = [
        {
            category: "Frontend Development",
            icon: "</>", /* Text placeholder if icons not installed */
            skills: ["HTML5", "CSS3", "Bootstrap", "React JS"],
            gradient: "linear-gradient(135deg, #0ea5e9, #3b82f6)"
        },
        {
            category: "Backend & Database",
            icon: "DB",
            skills: ["Core Java", "SpringBoot (CRUD)", "REST APIs", "MVC", "MySQL (RDBMS / SQL Queries)"],
            gradient: "linear-gradient(135deg, #10b981, #059669)"
        },
        {
            category: "Development Tools",
            icon: "⚙️",
            skills: ["VS Code", "Google Antigravity", "Git & GitHub", "Postman", "Thunder Client"],
            gradient: "linear-gradient(135deg, #f59e0b, #d97706)"
        }
    ];

    return (
        <section id="skills" className="py-5" style={{ backgroundColor: '#f8fafc' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="text-center mb-5">
                            <h2 className="display-6 fw-bold text-dark mb-3">Technical Skills & Expertise</h2>
                            <p className="text-muted lead">A comprehensive overview of my capabilities in software development</p>
                        </div>
                        
                        <div className="row g-4">
                            {skillsData.map((group, index) => (
                                <div key={index} className="col-md-4 d-flex">
                                    <div className="card w-100 border-0 shadow-sm rounded-4 overflow-hidden transition-hover" style={{ transition: 'transform 0.3s ease, box-shadow 0.3s ease' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 .125rem .25rem rgba(0,0,0,.075)'; }}>
                                        <div className="card-header border-0 text-white text-center py-4" style={{ background: group.gradient }}>
                                            <div className="mb-2" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                                                {group.icon}
                                            </div>
                                            <h3 className="h5 fw-bold mb-0">{group.category}</h3>
                                        </div>
                                        <div className="card-body p-4 bg-white">
                                            <div className="d-flex flex-wrap gap-2 justify-content-center">
                                                {group.skills.map((skill, idx) => (
                                                    <span key={idx} className="badge rounded-pill fw-medium py-2 px-3" style={{ backgroundColor: '#e2e8f0', color: '#1e293b', border: '1px solid #cbd5e1' }}>
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Certification Banner */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden mt-5 w-100 transition-hover" style={{ background: 'linear-gradient(to right, #1e293b, #0f172a)', transition: 'transform 0.3s ease' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}>
                            <div className="card-body p-4 p-md-5 d-flex flex-column flex-md-row align-items-center justify-content-between">
                                <div className="text-center text-md-start mb-4 mb-md-0">
                                    <h3 className="h4 text-white fw-bold mb-2 d-flex align-items-center justify-content-center justify-content-md-start">
                                        <span style={{ fontSize: '1.5rem', marginRight: '10px' }}>🏆</span>
                                        Full Stack Developer Certification
                                    </h3>
                                    <p className="text-light text-opacity-75 mb-0 fs-6">
                                        Successfully completed the comprehensive course perfectly at <strong>FITA Academy, Tiruppur Branch</strong>.
                                    </p>
                                </div>
                                <div className="flex-shrink-0">
                                    {/* Link to the local certificate PDF file in the public folder */}
                                    <a href="/Certificate_35666.pdf" target="_blank" rel="noopener noreferrer" className="btn border-0 rounded-pill px-4 py-2 fw-bold shadow-sm text-dark d-flex align-items-center" style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)', transition: 'transform 0.2s ease' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}>
                                        View Certificate <span className="ms-2">↗</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}