import { useState, useEffect } from "react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#resume", label: "Resume" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#faq", label: "FAQ" },
  { href: "#testimonials", label: "Clients" },
  { href: "#contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  { href: "https://x.com/", icon: "𝕏" },
  { href: "https://facebook.com/", icon: "f" },
  { href: "https://instagram.com/", icon: "◎" },
  { href: "https://github.com/", icon: "⌥" },
  { href: "https://dribbble.com/", icon: "◉" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${stuck ? "stuck" : ""}`}>
        <div className="wrap">
          <div className="nav-row">
            <a href="#home" className="nav-logo">P<span>S</span></a>
            <div className="nav-phone">📞 (+91) 799 080 9816</div>
            <button className="nav-burger" onClick={() => setOpen(true)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`overlay ${open ? "" : "off"}`}>
        <div className="ov-left">
          <button className="ov-close" onClick={() => setOpen(false)}>✕</button>
          <nav className="ov-links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="ov-link" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="ov-foot">
            <div className="ov-socials">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer">{s.icon}</a>
              ))}
            </div>
            <span>© 2025 Patel Shrey</span>
          </div>
        </div>
        <div className="ov-right">
          <p className="ov-tagline">Building<br />clean, fast &<br />creative web<br />experiences.</p>
          <a href="#contact" className="btn-accent" onClick={() => setOpen(false)}>Hire Me →</a>
        </div>
      </div>
    </>
  );
}