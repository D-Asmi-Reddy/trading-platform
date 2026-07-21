import React from "react";

function Stats() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">

        {/* Left Section */}
        <div className="col-6 p-5 mt-5">
          <h2 className="mb-4">Why Choose ASCENT?</h2>

          <h4> Live Market Insights</h4>
          <p className="mb-4 " >
            Stay updated with real-time stock prices and market trends to make
            informed investment decisions.
          </p>

          <h4> Secure & Reliable</h4>
          <p className="mb-4">
            Your data and investments are protected with industry-standard
            security and encryption.
          </p>

          <h4> Smart Portfolio Management</h4>
          <p className="mb-4">
            Track your holdings, monitor profits and losses, and manage your
            investments from one intuitive dashboard.
          </p>

          <h4> Designed for Everyone</h4>
          <p>
            Whether you're a beginner or an experienced trader, ASCENT provides
            tools that make investing simple and efficient.
          </p>
        </div>

        {/* Right Section */}
        <div className="col-6 text-center">
          <img
            src="images/ecosystem.png"
            alt="Trading Platform"
            className="img-fluid"
            style={{ maxWidth: "80%" }}
          />
          <div className="text-center mt-4">
  <a href="#" className="mx-5 text-decoration-none fs-5">
    Explore Ascent <i className="fa-solid fa-arrow-right"></i>
  </a>

  <a href="#" className="mx-5 text-decoration-none fs-5">
    Open Demo <i className="fa-solid fa-arrow-right"></i>
  </a>
</div>
        </div>

      </div>
    </div>
  );


}

export default Stats;