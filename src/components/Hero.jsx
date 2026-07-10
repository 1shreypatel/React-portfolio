import { useState, useEffect } from "react";

const WORDS = ["DEVELOPER", "HTML EXPERT", "CSS WIZARD", "REACT LEARNER"];

export default function Hero() {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = WORDS[wordIdx];
    const speed = deleting ? 70 : charIdx === word.length ? 1400 : 130;
    const t = setTimeout(() => {
      if (!deleting && charIdx < word.length) {
        setCharIdx((c) => c + 1);
        setText(word.slice(0, charIdx + 1));
      } else if (!deleting && charIdx === word.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
        setText(word.slice(0, charIdx - 1));
      } else {
        setDeleting(false);
        setWordIdx((i) => (i + 1) % WORDS.length);
        setCharIdx(0);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx]);

  return (
    <section id="home">
      <div className="wrap">
        <div className="hero-grid">

          <div className="fade-up">
            <p className="hero-eyebrow">Welcome to my portfolio</p>
            <h1 className="hero-name">Patel <b>Shrey</b></h1>
            <p className="hero-typed">
              <em>{text}</em>
              <span className="hero-cursor">|</span>
            </p>
            <p className="hero-loc">📍 Surat, Gujarat, India</p>
            <div className="hero-btns">
              <a href="#portfolio" className="btn-accent">View Work →</a>
              <a href="#contact" className="btn-outline">Contact Me</a>
            </div>
            <div className="hero-scroll">
              <span className="hero-scroll-dot"></span>
              Scroll to explore
            </div>
          </div>

          <div className="hero-right fu-2">
            <div className="hero-img-bg">
              <div className="hero-initials">PS</div>
            </div>
            <div className="hero-badge-wrap">
              <div className="hero-badge">
                <div className="hero-badge-n">1+</div>
                <div className="hero-badge-t">Yrs Experience</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}