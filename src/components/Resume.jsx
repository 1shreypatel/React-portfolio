import { useEffect, useRef, useState } from "react";

const EDUCATION = [
  { year: "2025 – Now", title: "Full-Stack Self Learning", place: "Online Platforms", desc: "Firebase, authentication, React hooks, and responsive design from scratch." },
  { year: "2022 – 2025", title: "Diploma in Computer Engineering", place: "Govt. Polytechnic, Surat", desc: "Programming fundamentals, hardware basics, and hands-on mini project development." },
  { year: "2025 – 2027", title: "Bachelor in Computer Science", place: "Gujarat Technological Univ.", desc: "Web dev, data structures, DBMS. Built projects using HTML / CSS / JS." },
];

const EXPERIENCE = [
  { year: "Jan – Mar 2024", title: "Web Developer Intern", place: "CodSoft Technologies", desc: "Landing page design, form validation, responsive layouts with HTML + Bootstrap." },
  { year: "2023 – Present", title: "Freelance Front-End Dev", place: "Remote", desc: "10+ websites — portfolios, service pages using HTML, CSS, JS, Firebase." },
  { year: "Ongoing", title: "Practice Projects", place: "Self", desc: "Animated forms, service sites, backend integration explorations." },
];

const SKILLS = [
  { name: "HTML", pct: 95 },
  { name: "CSS", pct: 90 },
  { name: "Bootstrap", pct: 99 },
  { name: "Responsive Design", pct: 95 },
  { name: "Web Design", pct: 65 },
  { name: "React JS", pct: 50 },
];

export default function Resume() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="resume">
      <div className="wrap">

        <div className="resume-head">
          <span className="s-tag">Resume</span>
          <h2 className="s-title">My <b>Background</b></h2>
        </div>

        <div className="resume-cols">
          <div>
            <div className="tl-head">📚 Education</div>
            {EDUCATION.map((e, i) => (
              <div key={i} className="tl-item">
                <div className="tl-dot"></div>
                <div className="tl-yr">{e.year}</div>
                <div className="tl-title">{e.title}</div>
                <div className="tl-place">{e.place}</div>
                <div className="tl-desc">{e.desc}</div>
              </div>
            ))}
          </div>

          <div>
            <div className="tl-head">💼 Experience</div>
            {EXPERIENCE.map((e, i) => (
              <div key={i} className="tl-item">
                <div className="tl-dot"></div>
                <div className="tl-yr">{e.year}</div>
                <div className="tl-title">{e.title}</div>
                <div className="tl-place">{e.place}</div>
                <div className="tl-desc">{e.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div ref={ref}>
          <div className="sk-head">⚡ Skills</div>
          <div className="sk-grid">
            {SKILLS.map((s) => (
              <div key={s.name}>
                <div className="sk-row">
                  <span>{s.name}</span>
                  <span className="sk-pct">{s.pct}%</span>
                </div>
                <div className="sk-track">
                  <div className="sk-bar" style={{ width: visible ? `${s.pct}%` : "0%" }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}