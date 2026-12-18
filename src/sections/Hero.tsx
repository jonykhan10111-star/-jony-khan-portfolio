
import { ArrowUpRight, Download, Code2, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="hero-container">
        {/* Hero Content */}
        <div className="hero-card floating-element">
          <div className="hero-badge">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1 className="hero-title">
            Jony <span>Khan</span>
          </h1>

          <h2 className="hero-subtitle">
            Building Digital Experiences
          </h2>

          <p className="hero-description">
            I'm a Frontend Developer passionate about creating
            modern, responsive, and user-friendly web experiences.
            I love turning ideas into beautiful and functional
            digital products.
          </p>

          {/* Hero Buttons */}
          <div className="hero-actions">
            <a href="#projects" className="hero-btn hero-btn-primary">
              View My Work
              <ArrowUpRight size={19} />
            </a>

            <a href="#contact" className="hero-btn hero-btn-secondary">
              Contact Me
            </a>

            <a
              href="/jony-khan-resume.pdf"
              download="jony-khan-resume.pdf"
              className="hero-btn hero-btn-secondary"
            >
              Download Resume
              <Download size={18} />
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-socials">
            <a
              href="https://github.com/jonykhan10111-star"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hero-social-link"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hero-social-link"
            >
              <FaLinkedinIn />
            </a>

            <span className="social-divider"></span>

            <span className="social-text">
              SCROLL TO EXPLORE
            </span>
          </div>
        </div>

        {/* Developer Profile Card */}
        <div className="hero-visual">
          <div className="hero-profile-card">
            <div className="profile-card-header">
              <div className="profile-card-icon">
                <Code2 size={22} />
              </div>

              <span>Developer Profile</span>

              <Sparkles className="profile-sparkle" size={20} />
            </div>

            <div className="profile-avatar">JK</div>

            <h3 className="profile-name">Jony Khan</h3>

            <p className="profile-role">
              Frontend Developer
            </p>

            <div className="profile-divider"></div>

            <p className="profile-skills-title">
              TECHNOLOGIES I WORK WITH
            </p>

            <div className="profile-skills">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>TypeScript</span>
            </div>

            <div className="profile-card-footer">
              <span className="status-dot"></span>
              <span>Always Learning & Building</span>
            </div>
          </div>

          <div className="floating-badge">
            <Sparkles size={16} />
            Creative Developer
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
