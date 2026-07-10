const SERVICES = [
  { icon: "🎨", title: "Graphic Design", desc: "Clean minimal designs using Canva and Figma — banners, posters, and modern web UI components." },
  { icon: "💻", title: "Web Development", desc: "Responsive websites with HTML, CSS, JavaScript, Bootstrap. Exploring Firebase and Node.js." },
  { icon: "✏️", title: "Web Design", desc: "Mobile-first layouts with smooth animations, hover effects, and modern typography." },
  { icon: "🏷️", title: "Brand Identity", desc: "Visual consistency for personal and small business portfolios — logos, colors, themes." },
  { icon: "📊", title: "Business Analysis", desc: "Organizing features using Notion and Figma to plan clean and structured layouts." },
  { icon: "📣", title: "Digital Marketing", desc: "SEO, social media marketing, and Google tools to improve website visibility and traffic." },
];

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">

        <div className="srv-head">
          <div>
            <span className="s-tag">What I Do</span>
            <h2 className="s-title">Services I <b>Offer</b></h2>
          </div>
          <a href="#contact" className="btn-ghost">Work With Me →</a>
        </div>

        <div className="srv-grid">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="srv-card">
              <div className="srv-num">0{i + 1}</div>
              <div className="srv-icon">{s.icon}</div>
              <h3 className="srv-title">{s.title}</h3>
              <p className="srv-desc">{s.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}