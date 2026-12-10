
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>HelpConnect.</h2>
          <p>
            Connecting volunteers with opportunities
            to create positive change.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#opportunities">Opportunities</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Our Mission</h3>
          <p>Make volunteering easier and accessible to everyone.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 HelpConnect. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
