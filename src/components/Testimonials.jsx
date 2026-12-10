
const testimonials = [
  {
    name: "Sarah Ahmed",
    role: "Volunteer",
    message: "HelpConnect helped me find meaningful opportunities and meet amazing people."
  },
  {
    name: "Youssef Karim",
    role: "Community Member",
    message: "A simple and useful platform that encourages people to help their communities."
  },
  {
    name: "Lina Omar",
    role: "Volunteer",
    message: "I love how easy it is to discover volunteering activities."
  }
];

function Testimonials() {
  return (
    <section className="testimonials section-padding">
      <div className="section-heading">
        <span className="tag">TESTIMONIALS</span>
        <h2>What People Say</h2>
        <p>Experiences from our community.</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <div className="stars">★★★★★</div>
            <p>"{item.message}"</p>
            <h3>{item.name}</h3>
            <span>{item.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
