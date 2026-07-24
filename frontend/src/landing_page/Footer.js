import React from "react";

function Footer() {
  return (
    <footer className="bg-body-tertiary border-top py-5">
      <div className="container">
        <div className="row">
          {/* Logo */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <img
              src="media/images/logo.png"
              alt="StockFlow Logo"
              className="img-fluid mb-3"
              style={{ width: "140px" }}
            />

            <p className="text-secondary small">
              &copy; 2026-2027, StockFlow Pvt Ltd.
              <br />
              All rights reserved.
            </p>

            <div className="icons">
              <a href="#" className="social-icon">
                <i className="fa-brands fa-square-facebook"></i>
              </a>

              <a href="#" className="social-icon">
                <i className="fa-brands fa-linkedin"></i>
              </a>

              <a href="#" className="social-icon">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Company */}
          <div className="col-6 col-md-6 col-lg-3 mb-4">
            <h6 className="fw-semibold mb-3">Company</h6>

            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              About
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Philosophy
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Press & Media
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Careers
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              StockFlow Cares
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Open Source
            </a>
            <a href="#" className="footer-link d-block text-decoration-none">
              Referral Program
            </a>
          </div>

          {/* Support */}
          <div className="col-6 col-md-6 col-lg-3 mb-4">
            <h6 className="fw-semibold mb-3">Support</h6>

            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Contact Us
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Support Portal
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              File a Complaint
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Complaint Status
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Bulletin
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Circular
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Blog
            </a>
            <a href="#" className="footer-link d-block text-decoration-none">
              Downloads
            </a>
          </div>

          {/* Account */}
          <div className="col-6 col-md-6 col-lg-3 mb-4">
            <h6 className="fw-semibold mb-3">Account</h6>

            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Open Demat Account
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Minor Account
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              NRI Account
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              HUF Account
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Commodity
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Dematerialisation
            </a>
            <a
              href="#"
              className="footer-link d-block text-decoration-none mb-2"
            >
              Fund Transfer
            </a>
            <a href="#" className="footer-link d-block text-decoration-none">
              MTF
            </a>
          </div>
        </div>
      </div>
      <div className="container mt-4 pt-4 footer-disclaimer">
        <p className="small text-secondary">
          StockFlow Pvt Ltd. is a technology platform providing tools for
          market analysis and investment education. This website is created for
          educational and demonstration purposes only and does not provide
          financial, investment, or trading advice.
        </p>

        <p className="small text-secondary">
          Investments in securities are subject to market risks. Users should
          read all relevant documents carefully before making any investment
          decisions. Past performance is not indicative of future results.
        </p>

        <p className="small text-secondary">
          Users are advised to safeguard their account credentials and verify
          all transactions independently. StockFlow will never ask for your
          passwords, OTPs, or confidential financial information through email,
          phone calls, or messages.
        </p>

        <p className="small text-secondary">
          This project is a portfolio application inspired by modern stock
          trading platforms and is intended solely for learning and
          demonstration purposes. It is not registered with SEBI, NSE, BSE, or
          any financial regulatory authority.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
