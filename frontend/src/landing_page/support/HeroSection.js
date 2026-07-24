import React from "react";

function HeroSection() {
  return (
    <section className="py-5" style={{ backgroundColor: "#6e9ed9" }}>
      <div className="container text-white">
        
        {/* Top row */}
        <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap">
          <h2 className="fw-semibold mb-3 mb-md-0">
            Support Portal
          </h2>

          <a
            href="#"
            className="text-white text-decoration-none border-bottom border-white pb-1"
          >
            Track Tickets
          </a>
        </div>

        <div className="row align-items-center gy-4">

          {/* Left Section */}
          <div className="col-lg-7">

            <h1 className="fw-normal display-6 mb-3 fs-4">
              How can we help you today?
            </h1>

            <p className="fs-6 mb-4 text-white-50">
              Browse our most common support topics or raise a ticket for
              personalized assistance. We're here to help you with account,
              trading, funds, and portfolio related queries.
            </p>

            {/* Quick Links */}
            <div className="d-flex flex-wrap gap-4">

              <a href="#" className="text-white text-decoration-none">
                <i className="fa-solid fa-user-plus me-2"></i>
                Account Opening
              </a>

              <a href="#" className="text-white text-decoration-none">
                <i className="fa-solid fa-wallet me-2"></i>
                Funds
              </a>

              <a href="#" className="text-white text-decoration-none">
                <i className="fa-solid fa-chart-line me-2"></i>
                Trading
              </a>

              <a href="#" className="text-white text-decoration-none">
                <i className="fa-solid fa-briefcase me-2"></i>
                Portfolio
              </a>

              <a href="#" className="text-white text-decoration-none">
                <i className="fa-solid fa-piggy-bank me-2"></i>
                Mutual Funds
              </a>

            </div>
          </div>

          {/* Right Section */}
          <div className="col-lg-5">

            <div className="bg-white text-dark rounded-4 p-4 shadow-sm">

              <div className="d-flex align-items-center mb-3">
                <h5 className="fw-bold mb-0">Featured</h5>
              </div>

              <ul className="list-unstyled mb-0">

                <li className="mb-3">
                  <a
                    href="#"
                    className="d-flex justify-content-between align-items-center text-dark text-decoration-none"
                  >
                    <span>Latest platform updates</span>
                    <i className="fa-solid fa-chevron-right text-primary"></i>
                  </a>
                </li>

                <li className="mb-3">
                  <a
                    href="#"
                    className="d-flex justify-content-between align-items-center text-dark text-decoration-none"
                  >
                    <span>Important market circulars</span>
                    <i className="fa-solid fa-chevron-right text-primary"></i>
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="d-flex justify-content-between align-items-center text-dark text-decoration-none"
                  >
                    <span>Frequently asked questions</span>
                    <i className="fa-solid fa-chevron-right text-primary"></i>
                  </a>
                </li>

              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;