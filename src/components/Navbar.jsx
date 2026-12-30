function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="logo">
        <span>♥</span> HelpConnect
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#opportunities">Opportunities</a>
        <a href="#dashboard">Dashboard</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#opportunities" className="nav-button">
        Join Us →
      </a>
    </nav>
  );
}

export default Navbar;