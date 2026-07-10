const CONTACT_INFO = [
  { icon: "📍", label: "Location", value: "Surat, Gujarat, India" },
  { icon: "📞", label: "Call", value: "(+91) 799 080 9816" },
  { icon: "✉️", label: "Email", value: "shrey@gmail.com" },
];

const SOCIAL_LINKS = [
  { href: "https://x.com/", icon: "𝕏" },
  { href: "https://facebook.com/", icon: "f" },
  { href: "https://instagram.com/", icon: "◎" },
  { href: "https://github.com/", icon: "⌥" },
  { href: "https://dribbble.com/", icon: "◉" },
];

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">

        <div className="ct-head">
          <span className="s-tag">Contact</span>
          <h2 className="s-title">Let's Get <b>In Touch</b></h2>
        </div>

        <div className="ct-grid">

          <div>
            <p className="ct-intro">
              I enjoy discussing new projects and creative challenges. Share as much info as
              possible so we can make the most of our first chat.
            </p>
            {CONTACT_INFO.map((item) => (
              <div key={item.label} className="ct-row">
                <div className="ct-icon">{item.icon}</div>
                <div>
                  <div className="ct-lbl">{item.label}</div>
                  <div className="ct-val">{item.value}</div>
                </div>
              </div>
            ))}
            <div className="ct-socs">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="ct-soc">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="ct-form-ttl">Estimate your Project</div>
            <div className="ct-form">
              <div>
                <label className="flbl">Your Name</label>
                <input type="text" className="finput" placeholder="Patel Shrey" />
              </div>
              <div>
                <label className="flbl">Email Address</label>
                <input type="email" className="finput" placeholder="shrey@gmail.com" />
              </div>
              <div>
                <label className="flbl">How can I help?</label>
                <textarea className="finput" placeholder="Tell me about your project..."></textarea>
              </div>
              <button className="btn-accent">Send Message →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}