import { Link } from "react-router-dom";
import "../styles/Hero.css";
import img from "../assets/hero.avif";

const Hero = () => {
  return (
    <>
      {/* ================= HERO ================= */}
      <div className="hero-container" id="home">
        <nav className="navbar">
          <h2 className="logo">EduConnekt</h2>

          <ul className="nav-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>

          <Link to="/login" className="signin">
            Sign In
          </Link>
        </nav>

        <div className="hero-content">
          <div className="hero-text">
            <h1>Make Learning Social</h1>
            <p className="tagline">Where Learning Meets Connection</p>
            <p className="description">
              EduConnekt brings students, educators, and mentors together in one
              interactive learning platform.
            </p>

            <Link to="/register" className="cta-btn">
              Get Started →
            </Link>
          </div>

          <div className="hero-image">
            <img src={img} alt="Learning illustration" />
          </div>
        </div>
      </div>

      {/* ================= ABOUT ================= */}
      <section className="about-section" id="about">
        <h2>Why EduConnekt?</h2>
        <p className="section-desc">
          Learning works best when it’s social, collaborative, and guided by
          experts.
        </p>

        <div className="about-cards">
          <div className="about-card">
            <h3>Community Learning</h3>
            <p>Connect with peers and learn together.</p>
          </div>

          <div className="about-card">
            <h3>Expert Mentorship</h3>
            <p>Get guidance from educators & professionals.</p>
          </div>

          <div className="about-card">
            <h3>Career Focused</h3>
            <p>Build real-world skills that matter.</p>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="contact-section" id="contact">
        <h2>Contact Us</h2>
        <p className="section-desc">
          Have questions? Let’s build the future of learning together.
        </p>

        <div className="contact-box">
          <p>📧 support@educonnekt.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 India</p>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} EduConnekt. All rights reserved to fab6.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </>
  );
};

export default Hero;
