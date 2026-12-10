import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OpportunityCard from "./components/OpportunityCard";
import About from "./components/About";
import Contact from "./components/Contact";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Dashboard from "./components/Dashboard";
import OpportunityDetails from "./components/OpportunityDetails";
import AuthModal from "./components/AuthModal";
import Footer from "./components/Footer";

import opportunities from "./data/opportunities";

function App() {
  // States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [joined, setJoined] = useState([]);
  const [saved, setSaved] = useState([]);

  // Categories
  const categories = [
    "All",
    ...new Set(opportunities.map((item) => item.category))
  ];

  // Search and filter
  const filteredOpportunities = opportunities.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.title.toLowerCase().includes(searchText) ||
      item.location.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // Join opportunity
  const handleJoin = (opportunity) => {
    const alreadyJoined = joined.some(
      (item) => item.title === opportunity.title
    );

    if (alreadyJoined) {
      alert("You already joined this opportunity!");
      return;
    }

    setJoined((previous) => [...previous, opportunity]);
    setSelectedOpportunity(null);

    alert("Thank you! Your demo application has been recorded.");
  };

  // Save opportunity
  const handleSave = (opportunity) => {
    const alreadySaved = saved.some(
      (item) => item.title === opportunity.title
    );

    if (alreadySaved) {
      setSaved((previous) =>
        previous.filter((item) => item.title !== opportunity.title)
      );
    } else {
      setSaved((previous) => [...previous, opportunity]);
    }
  };

  // Open login
  const openLogin = () => {
    setAuthMode("login");
    setAuthOpen(true);
  };

  // Open register
  const openRegister = () => {
    setAuthMode("register");
    setAuthOpen(true);
  };

  return (
    <div className="app">

      {/* Navigation */}
      <Navbar />

      <main>

        {/* Home Section */}
        <div id="home">
          <Hero />
        </div>

        {/* Opportunities Section */}
        <section
          className="opportunities-section section-padding"
          id="opportunities"
        >
          <div className="section-heading">
            <span className="tag">MAKE A DIFFERENCE</span>

            <h2>Explore Opportunities</h2>

            <p>
              Discover meaningful volunteering activities,
              connect with associations and make a positive
              difference in your community.
            </p>
          </div>

          {/* Search and Categories */}
          <div className="search-filter">

            <input
              type="search"
              placeholder="Search opportunities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Categories" : item}
                </option>
              ))}
            </select>

          </div>

          {/* Opportunities Cards */}
          <div className="opportunities-grid">

            {filteredOpportunities.length > 0 ? (

              filteredOpportunities.map((item, index) => (

                <div
                  key={item.id || index}
                  className="opportunity-wrapper"
                >
                  <OpportunityCard
                    opportunity={item}
                    onJoin={() => setSelectedOpportunity(item)}
                  />

                  <button
                    className="save-button"
                    onClick={() => handleSave(item)}
                  >
                    {saved.some(
                      (savedItem) =>
                        savedItem.title === item.title
                    )
                      ? "♥ Saved"
                      : "♡ Save"}
                  </button>
                </div>

              ))

            ) : (

              <p className="empty-message">
                No opportunities found.
                Try another search or category.
              </p>

            )}

          </div>
        </section>

        {/* Impact Section */}
        <section className="impact-section section-padding">

          <div className="section-heading">
            <span className="tag">OUR IMPACT</span>

            <h2>Together, We Create Change</h2>

            <p>
              Every small action can create a big impact.
            </p>
          </div>

          <div className="impact-grid">

            <div className="impact-card">
              <h3>500+</h3>
              <p>Volunteers</p>
            </div>

            <div className="impact-card">
              <h3>80+</h3>
              <p>Associations</p>
            </div>

            <div className="impact-card">
              <h3>120+</h3>
              <p>Opportunities</p>
            </div>

            <div className="impact-card">
              <h3>2,000+</h3>
              <p>Volunteer Hours</p>
            </div>

          </div>
        </section>

        {/* About Section */}
        <div id="about">
          <About />
        </div>

        {/* How It Works */}
        <section className="how-section section-padding">

          <div className="section-heading">
            <span className="tag">HOW IT WORKS</span>

            <h2>Start Volunteering in 3 Steps</h2>

            <p>
              Getting involved is simple and easy.
            </p>
          </div>

          <div className="steps-grid">

            <div className="step-card">
              <span>01</span>
              <h3>Discover</h3>
              <p>
                Explore available volunteering opportunities
                in different categories.
              </p>
            </div>

            <div className="step-card">
              <span>02</span>
              <h3>Choose</h3>
              <p>
                Select the activity that matches
                your interests and skills.
              </p>
            </div>

            <div className="step-card">
              <span>03</span>
              <h3>Participate</h3>
              <p>
                Join the community and help create
                positive change.
              </p>
            </div>

          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />

        {/* FAQ */}
        <FAQ />

        {/* Volunteer Dashboard */}
        <Dashboard />

        {/* Contact */}
        <div id="contact">
          <Contact />
        </div>

      </main>

      {/* Footer */}
      <Footer />

      {/* Opportunity Details Modal */}
      <OpportunityDetails
        opportunity={selectedOpportunity}
        onClose={() => setSelectedOpportunity(null)}
        onJoin={handleJoin}
      />

      {/* Authentication Buttons */}
      <div className="auth-actions">

        <button onClick={openLogin}>
          Login
        </button>

        <button onClick={openRegister}>
          Register
        </button>

      </div>

      {/* Login and Register Modal */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        mode={authMode}
      />

    </div>
  );
}

export default App;