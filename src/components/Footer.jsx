import { useState, useEffect } from "react";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-row">
          <div className="footer-logo">P<span>S</span></div>
          <div className="footer-copy">© 2025 <a href="#home">Patel Shrey</a>. All Rights Reserved.</div>
          <div className="footer-copy">Designed by <a href="#home">Shrey</a></div>
        </div>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const fn = () => setOn(window.scrollY > 300);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <button className={`btt ${on ? "on" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} >
      ↑
    </button>
  );
}