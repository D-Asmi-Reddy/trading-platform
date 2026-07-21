import React from "react";

function Footer() {
  return (
    <footer className="bg-light mt-5 pt-5 border-top">
      <div className="container">

        <div className="row">

          {/* Logo & Socials */}
          <div className="col-md-3">

            <img
              src="images/logo.png"
              alt="Ascent Logo"
              style={{ width: "180px" }}
            />

            <p className="text-muted mt-3">
              © 2026 Ascent Technologies Pvt. Ltd.
              <br />
              Rise with Every Investment.
            </p>

            <div className="fs-4">

              <a href="#" className="text-dark me-3">
                <i className="fab fa-x-twitter"></i>
              </a>

              <a href="#" className="text-dark me-3">
                <i className="fab fa-instagram"></i>
              </a>

              <a href="#" className="text-dark me-3">
                <i className="fab fa-linkedin"></i>
              </a>

              <a href="#" className="text-dark me-3">
                <i className="fab fa-youtube"></i>
              </a>

              <a href="#" className="text-dark">
                <i className="fab fa-github"></i>
              </a>

            </div>

          </div>

          {/* Products */}

          <div className="col-md-3">
            <h5 className="mb-3">Products</h5>

            <p><a href="#" className="text-decoration-none text-secondary">Stocks</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">Mutual Funds</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">ETFs</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">IPO Investments</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">Market Insights</a></p>

          </div>

          {/* Learn */}

          <div className="col-md-3">

            <h5 className="mb-3">Learn</h5>

            <p><a href="#" className="text-decoration-none text-secondary">Beginner Guides</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">Trading Basics</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">Investment Courses</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">Community Forum</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">FAQs</a></p>

          </div>

          {/* Company */}

          <div className="col-md-3">

            <h5 className="mb-3">Company</h5>

            <p><a href="#" className="text-decoration-none text-secondary">About Us</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">Careers</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">Privacy Policy</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">Terms of Service</a></p>
            <p><a href="#" className="text-decoration-none text-secondary">Contact</a></p>

          </div>

        </div>

        <hr className="my-4" />

        <p className="text-muted small">
          Investing involves market risk. Please read all related documents carefully before investing.
          The information provided on Ascent is for educational purposes only and should not be considered
          financial advice. Users are encouraged to conduct their own research before making investment decisions.
        </p>

        <p className="text-muted small">
          © 2026 Ascent Technologies Pvt. Ltd. All Rights Reserved.
        </p>
        

      </div>
    </footer>
  );
}

export default Footer;