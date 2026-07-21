import React from 'react';

function Hero() {
  return (
    <div className="container p-5 mt-5">
      <div className="row text-center">
        <img
          src="images/hero.png"
          alt="Hero Image"
          className="mb-5"
        />

       <h1 className="mt-5">Welcome to ASCENT</h1>

<p>
  A modern trading platform designed to help you invest wisely,
  monitor your portfolio, and grow your wealth with confidence.
</p>

<button
  className="btn btn-primary p-2 fs-5"
  style={{ width: "20%", margin: "0 auto" }}
>
  Get Started
</button>
      </div>
    </div>
  );
}

export default Hero;