import { ArrowUp } from "lucide-react";
import { FaGithub } from "react-icons/fa";
const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

function Footer() {
  function handleBackToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-top">

          <div className="footer-brand">
            <h2>
              Jony <span className="gradient-text">Khan</span>
            </h2>

            <p>
              Frontend Developer passionate about building
              modern, responsive and user-friendly web experiences.
            </p>
          </div>

          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <div className="footer-links">
              {footerLinks.map((link) => (
                <a key={link.name} href={link.href}>
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-social">
            <h3>Connect With Me</h3>

            <a
              href="https://github.com/jonykhan10111-star"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
            >
              <FaGithub size={20} />
              GitHub
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Jony Khan.
            All rights reserved.
          </p>

          <button
            type="button"
            className="back-to-top"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>

      </div>
    </footer>
  );
}

export default Footer;