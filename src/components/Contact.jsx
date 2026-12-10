
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting HelpConnect!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact section-padding" id="contact">
      <div className="section-heading">
        <span className="tag">GET IN TOUCH</span>
        <h2>Contact Us</h2>
        <p>Have a question? We would love to hear from you.</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={form.name}
          onChange={(e) => setForm({...form, name: e.target.value})}
          required
        />

        <input
          type="email"
          placeholder="Your email"
          value={form.email}
          onChange={(e) => setForm({...form, email: e.target.value})}
          required
        />

        <textarea
          placeholder="Write your message..."
          rows="5"
          value={form.message}
          onChange={(e) => setForm({...form, message: e.target.value})}
          required
        />

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;
