const INFO = [
  { label: "Name", value: "Patel Shrey" },
  { label: "Date of Birth", value: "28 February, 2006" },
  { label: "Email", value: "shrey@gmail.com" },
  { label: "Location", value: "Surat, Gujarat" },
];

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-grid">

          <div className="fade-up">
            <span className="s-tag">About Me</span>
            <h2 className="s-title">Hi, I'm <b>Patel Shrey</b></h2>
            <div className="s-rule"></div>
            <p className="about-body">
              I'm a front-end developer learning full-stack development through real-world
              projects. I use HTML, CSS, JavaScript, and Bootstrap to build clean, responsive
              websites. My goal is to become a creative problem-solver who builds user-friendly
              modern web applications.
            </p>
            <p className="about-body">
              I believe in <em>learning by doing</em> — improving my skills every single day.
            </p>
            <div className="info-grid">
              {INFO.map((item) => (
                <div key={item.label} className="info-cell">
                  <div className="info-lbl">{item.label}</div>
                  <div className="info-val">{item.value}</div>
                </div>
              ))}
            </div>
            <a href="#home" className="btn-accent" download>Download CV ↓</a>
          </div>

          <div className="fu-2">
            <div className="stat-col">
              <div className="stat-card accent">
                <div className="stat-n">1+</div>
                <div className="stat-l">Years of Experience</div>
              </div>
              <div className="stat-row">
                <div className="stat-mini">
                  <div className="stat-mini-n">10+</div>
                  <div className="stat-mini-l">Projects Done</div>
                </div>
                <div className="stat-mini">
                  <div className="stat-mini-n">100%</div>
                  <div className="stat-mini-l">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}