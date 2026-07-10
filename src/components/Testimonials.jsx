import { useState } from "react";

const TESTIMONIALS = [
  { name: "Ravi Mehta", loc: "Mumbai", init: "RM", text: "Shrey transformed our vision into a beautiful website. Sleek UI, smooth communication, delivered before the deadline." },
  { name: "Anjali Sharma", loc: "Delhi", init: "AS", text: "Professional, skilled, and reliable. He brought creative ideas that elevated our brand's online presence significantly." },
  { name: "Mohammad Irfan", loc: "Hyderabad", init: "MI", text: "Shrey handled our e-commerce site with great professionalism. Speed, responsiveness, and polish — top-notch." },
  { name: "Priya Desai", loc: "Ahmedabad", init: "PD", text: "Highly creative. Shrey gave our website a modern touch while keeping things simple. Great support too." },
  { name: "Rahul Verma", loc: "Pune", init: "RV", text: "One of the best developers we've worked with. Understood our goals and delivered beyond expectations." },
];

export default function Testimonials() {
  const [slide, setSlide] = useState(0);

  const isWide = typeof window !== "undefined" && window.innerWidth >= 960;
  const perView = isWide ? 3 : window.innerWidth >= 600 ? 2 : 1;
  const maxSlide = Math.max(0, TESTIMONIALS.length - perView);
  const shift = slide * (100 / perView + (18 / (perView * 10)));

  return (
    <section id="testimonials">
      <div className="wrap">

        <div className="t-top">
          <div>
            <span className="s-tag">Client Speak</span>
            <h2 className="s-title">What Clients <b>Say</b></h2>
          </div>
          <div className="t-nav">
            <button className="t-btn" onClick={() => setSlide((s) => Math.max(0, s - 1))}>←</button>
            <button className="t-btn" onClick={() => setSlide((s) => Math.min(maxSlide, s + 1))}>→</button>
          </div>
        </div>

        <div className="t-overflow">
          <div className="t-track" style={{ transform: `translateX(-${shift}%)` }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="t-card">
                <div className="t-q">"</div>
                <p className="t-txt">{t.text}</p>
                <div className="t-person">
                  <div className="t-av">{t.init}</div>
                  <div>
                    <div className="t-name">{t.name}</div>
                    <div className="t-loc">{t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}