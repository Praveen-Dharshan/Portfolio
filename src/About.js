import React from 'react';

export default function About() {
    return (
        <section id="home" className="d-flex align-items-center" style={{ minHeight: '100vh', background: '#0f172a', paddingTop: '80px', paddingBottom: '80px' }}>
            <div className="container">
                <div className="row justify-content-center align-items-center">
                    <div className="col-lg-7 col-md-6 text-center text-md-start pe-lg-5 mb-5 mb-md-0 order-2 order-md-1">
                        <div className="mb-4">
                            <span className="badge bg-primary bg-opacity-25 text-info rounded-pill px-3 py-2 fw-semibold mb-3 border border-primary border-opacity-25">
                                Welcome to my portfolio
                            </span>
                            <h1 className="display-4 fw-bold text-white mb-3" style={{ letterSpacing: '-1px' }}>
                                Hi, I am <span style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Praveen Dharshan</span>
                            </h1>
                            <h2 className="h3 fw-semibold text-white-50 mb-4">
                                Full Stack Java Developer
                            </h2>
                            <p className="lead text-light text-opacity-75 mb-5 lh-base" style={{ maxWidth: '850px', fontSize: '1.1rem' }}>
                                A motivated and detail-oriented aspiring Full-Stack Developer seeking an opportunity to work in a dynamic environment that fosters learning and professional growth. Proficient in HTML, CSS, JavaScript, Core Java, Spring Boot, REST APIs, and MySQL, with a strong understanding of Object-Oriented Programming and MVC architecture. Eager to continuously enhance my skills and contribute effectively to organizational success.
                            </p>
                            
                            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-md-start">
                                <a href="#get-in-touch" className="btn btn-primary btn-lg rounded-pill px-4 py-3 fw-bold shadow-sm transition-hover" style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', border: 'none' }}>
                                    Hire Me
                                </a>
                                <a href="#skills" className="btn btn-outline-light btn-lg rounded-pill px-4 py-3 fw-bold transition-hover d-flex align-items-center">
                                    View Skills <i className="bi bi-arrow-right ms-2"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-5 col-md-6 text-center order-1 order-md-2">
                        <div className="position-relative d-inline-block">
                            {/* Decorative glowing background */}
                            <div className="position-absolute top-50 start-50 translate-middle rounded-circle" style={{ width: '105%', height: '105%', background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', opacity: '0.2', zIndex: 0, filter: 'blur(15px)' }}></div>
                            
                            {/* Profile Image - Replace src with your actual image path */}
                            <img 
                                src="https://ui-avatars.com/api/?name=Praveen+Dharshan&size=400&background=1e293b&color=fff&font-size=0.33" 
                                alt="Praveen Dharshan" 
                                className="img-fluid rounded-circle position-relative shadow-lg border border-4"
                                style={{ zIndex: 1, maxWidth: '100%', height: 'auto', aspectRatio: '1/1', objectFit: 'cover', borderColor: '#1e293b' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}