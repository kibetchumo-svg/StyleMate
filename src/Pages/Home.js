// src/Pages/LandingPage.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";

function LandingPage() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold text-warning" href="/">Trim&Glow</a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#features">Features</a></li>
              <li className="nav-item"><a className="nav-link" href="/login">Login</a></li>
              <li className="nav-item"><a className="btn btn-warning text-dark ms-2" href="/signup">Sign Up</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero d-flex align-items-center text-center text-light">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3 animate-fade">
            Discover Top-Rated Barbers & Salons in Juja
          </h1>
          <p className="lead mb-4">
            Find your perfect look. Book appointments instantly with verified professionals.
          </p>
          <a href="/signup" className="btn btn-warning btn-lg fw-semibold">
            Get Started
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-4 text-dark">Why Choose Trim&Glow?</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <i className="bi bi-person-check display-4 text-warning mb-3"></i>
                  <h5 className="card-title fw-semibold">Trusted Experts</h5>
                  <p>All our barbers and stylists are verified professionals with top reviews.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <i className="bi bi-clock display-4 text-warning mb-3"></i>
                  <h5 className="card-title fw-semibold">Instant Booking</h5>
                  <p>Book appointments anytime, anywhere — no phone calls needed!</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <i className="bi bi-currency-exchange display-4 text-warning mb-3"></i>
                  <h5 className="card-title fw-semibold">Affordable Rates</h5>
                  <p>Compare prices and services to choose what fits your budget best.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-5 bg-dark text-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-5 text-warning">How It Works</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <h5 className="fw-semibold">1️⃣ Sign Up</h5>
              <p>Create your account in seconds to start exploring nearby barbers.</p>
            </div>
            <div className="col-md-4">
              <h5 className="fw-semibold">2️⃣ Find & Compare</h5>
              <p>Check profiles, ratings, and service prices of salons in Juja.</p>
            </div>
            <div className="col-md-4">
              <h5 className="fw-semibold">3️⃣ Book Instantly</h5>
              <p>Reserve your slot instantly and show up ready to glow!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-5">What Our Users Say</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card shadow-sm border-0 p-4">
                <p>“Best app in Juja! Found a new barber within minutes. Love it!”</p>
                <h6 className="text-warning">— Kevin M.</h6>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card shadow-sm border-0 p-4">
                <p>“The booking feature saved me so much time. Highly recommended!”</p>
                <h6 className="text-warning">— Faith T.</h6>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card shadow-sm border-0 p-4">
                <p>“Clean design and easy to use. My go-to salon app now.”</p>
                <h6 className="text-warning">— Anita W.</h6>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-center text-light bg-warning">
        <div className="container">
          <h2 className="fw-bold text-dark mb-3">Ready to Transform Your Look?</h2>
          <a href="/signup" className="btn btn-dark btn-lg fw-semibold">
            Join Trim&Glow Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 bg-dark text-light text-center">
        <div className="container">
          <p>© {new Date().getFullYear()} Trim&Glow | Designed with 💛 by Kibet Mutai Chumo</p>
        </div>
      </footer>
    </>
  );
}

export default LandingPage;
