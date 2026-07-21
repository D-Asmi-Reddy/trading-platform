



import React from "react";

function Awards() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5 mt-5">
        <h2>Your Financial Journey Starts Here</h2>
        <p className="text-muted fs-5">
          Everything you need to begin investing with confidence.
        </p>
      </div>

      <div className="row text-center">

        <div className="col-md-3">
          <div className="p-4 border rounded shadow-sm h-100">
            <i className="fa-solid fa-book-open fa-3x text-primary mb-3"></i>
            <h4>Learn</h4>
            <p className="text-muted">
              Understand the basics of investing through simple educational
              resources.
            </p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="p-4 border rounded shadow-sm h-100">
            <i className="fa-solid fa-chart-line fa-3x text-success mb-3"></i>
            <h4>Analyze</h4>
            <p className="text-muted">
              Follow market trends and monitor stock performance with live data.
            </p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="p-4 border rounded shadow-sm h-100">
            <i className="fa-solid fa-wallet fa-3x text-warning mb-3"></i>
            <h4>Invest</h4>
            <p className="text-muted">
              Build your portfolio by investing in stocks, ETFs, and mutual
              funds.
            </p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="p-4 border rounded shadow-sm h-100">
            <i className="fa-solid fa-arrow-trend-up fa-3x text-danger mb-3"></i>
            <h4>Grow</h4>
            <p className="text-muted">
              Track your investments and achieve your long-term financial goals.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Awards;