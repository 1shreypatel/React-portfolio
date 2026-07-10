import { useState } from "react";

const FAQS = [
  { q: "Who are you?", a: "I'm Shrey — a passionate front-end developer who loves building clean, fast web experiences." },
  { q: "What skills do you have?", a: "HTML, CSS, JavaScript, Bootstrap, Firebase, Figma, and currently learning React and backend." },
  { q: "How can you help me?", a: "I can design and develop responsive websites tailored for your business or personal brand." },
  { q: "Do you work on freelance projects?", a: "Yes! Open to freelance work. Drop a message through the contact form." },
  { q: "Which tools do you use?", a: "VS Code, Canva, Figma, GitHub, Firebase, and Google tools." },
  { q: "Are you available for remote work?", a: "Absolutely — available remotely and happy to collaborate globally." },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq">
      <div className="wrap">
        <div className="faq-grid">

          <div className="faq-sticky">
            <span className="s-tag">FAQ</span>
            <h2 className="s-title">Have any <b>Questions?</b></h2>
            <div className="s-rule"></div>
            <div className="faq-box">
              <h3 className="faq-box-ttl">Still curious?</h3>
              <p className="faq-box-sub">Happy to answer anything about my work, availability, or process. Just reach out!</p>
              <a href="#contact" className="btn-ghost">Ask Me →</a>
            </div>
          </div>

          <div className="faq-list">
            {FAQS.map((faq, i) => (
              <div key={i} className={`faq-row ${open === i ? "open" : ""}`}>
                <button className="faq-q-btn" onClick={() => setOpen(open === i ? null : i)}>
                  {faq.q}
                  <span className="faq-plus">+</span>
                </button>
                <div className="faq-ans">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}