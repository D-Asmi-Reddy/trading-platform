
import React from "react";

function Pricing() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Left Section */}
        <div className="col-md-5 mt-5">
          <h2 className="mb-4">Simple & Transparent Pricing</h2>

          <p className="text-muted fs-5 mb-4">
            At Ascent, we believe investing should be affordable.
            No hidden charges, no surprises—just straightforward
            pricing that helps you focus on growing your wealth.
          </p>

          <a href="#" className="text-decoration-none fs-5">
            View Pricing <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        {/* Right Section */}
        <div className="col-md-7">
          <div className="row text-center">

            <div className="col-4">
              <h1 className="display-2 text-warning">0</h1>
              <p>Account Opening Fee</p>
            </div>

            <div className="col-4">
              <h1 className="display-2 text-warning">0%</h1>
              <p>Hidden Charges</p>
            </div>

            <div className="col-4">
              <h1 className="display-2 text-warning">24/7</h1>
              <p>Customer Support</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;