function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="tag">MAKE A DIFFERENCE TODAY</span>

        <h1>
          Small Actions.
          <br />
          <span>Big Changes.</span>
        </h1>

        <p>
          Connect with meaningful volunteering opportunities
          and become part of a community that makes a difference.
        </p>

        <div className="hero-actions">
          <a href="#opportunities" className="primary-btn">
            Explore Opportunities →
          </a>

          <a href="#about" className="secondary-btn">
            Learn More
          </a>
        </div>

        <div className="hero-numbers">
          <div>
            <strong>120+</strong>
            <span>Volunteers</span>
          </div>
          <div>
            <strong>35+</strong>
            <span>Associations</span>
          </div>
          <div>
            <strong>50+</strong>
            <span>Projects</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-circle">💚</div>
        <div className="floating-card">
          <span>🌍</span>
          <div>
            <strong>Make an impact</strong>
            <p>One action at a time</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;