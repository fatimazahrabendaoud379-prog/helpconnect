
import { useState } from "react";

const questions = [
  {
    question: "What is HelpConnect?",
    answer: "HelpConnect is a platform that connects volunteers with associations and community opportunities."
  },
  {
    question: "How can I become a volunteer?",
    answer: "You can explore opportunities and choose the activity that interests you."
  },
  {
    question: "Is registration free?",
    answer: "Yes, joining the HelpConnect community is free."
  },
  {
    question: "Can associations publish opportunities?",
    answer: "The platform is designed to help associations share volunteering opportunities."
  }
];

function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section className="faq section-padding">
      <div className="section-heading">
        <span className="tag">FAQ</span>
        <h2>Frequently Asked Questions</h2>
      </div>

      <div className="faq-list">
        {questions.map((item, index) => (
          <div className="faq-item" key={index}>
            <button
              className="faq-question"
              onClick={() => setActive(active === index ? null : index)}
            >
              {item.question}
              <span>{active === index ? "−" : "+"}</span>
            </button>

            {active === index && (
              <p className="faq-answer">{item.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
