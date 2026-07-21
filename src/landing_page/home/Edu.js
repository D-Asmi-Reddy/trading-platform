import React from "react";

function Education() {
    return (
        <div className="container py-5 mt-5">
            <div className="row align-items-center">

                {/* Left Section */}
                <div className="col-md-6 text-center">
                    <img
                        src="images/edu.png"
                        alt="Financial Education"
                        className="img-fluid"
                        style={{ width: "80%" }}
                    />
                </div>

                {/* Right Section */}
                <div className="col-md-6">

                    <h2 className="mb-4">
                        Learn Before You Invest
                    </h2>

                    <p className="text-muted mb-4 fs-5">
                        Explore beginner-friendly guides, market insights, and
                        investment strategies designed to help you build confidence
                        before making your first investment.
                    </p>

                    <a href="#" className="text-decoration-none fs-5">
                        Explore Learning Center
                        <i className="fa-solid fa-arrow-right ms-2"></i>
                    </a>

                    <br /><br />

                    <p className="text-muted mb-4 fs-5">
                        Join our investor community to ask questions, discuss market
                        trends, and learn from experienced traders and financial
                        experts.
                    </p>

                    <a href="#" className="text-decoration-none fs-5">
                        Join Community
                        <i className="fa-solid fa-arrow-right ms-2"></i>
                    </a>

                </div>

            </div>
        </div>
    );
}

export default Education;