import { useState } from "react";

const FILTERS = ["All", "Web Design", "Web Development", "Detailed", "Mockups"];

const PROJECTS = [
  { name: "Park Infinity", type: "Web Design", emoji: "🏙" },
  { name: "Sykling App", type: "Web Development", emoji: "🚴" },
  { name: "Netflix Clone", type: "Detailed", emoji: "🎬" },
  { name: "Prime Video UI", type: "Mockups", emoji: "📺" },
  { name: "Grocery Store", type: "Web Development", emoji: "🛒" },
  { name: "Sandbox Project", type: "Detailed", emoji: "🏗️" },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const shown = filter === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.type === filter);

  return (
    <section id="portfolio">
      <div className="wrap">

        <div className="pf-top">
          <div>
            <span className="s-tag">Portfolio</span>
            <h2 className="s-title">Recent <b>Projects</b></h2>
          </div>
          <div className="pf-filters">
            {FILTERS.map((f) => (
              <button key={f} className={`pf-btn ${filter === f ? "on" : ""}`} onClick={() => setFilter(f)} >
                {f}
              </button>
            ))}
          </div>
        </div>  

        <div className="pf-grid">
          {shown.map((p, i) => (
            <div key={i} className="pf-card">
              <div className="pf-thumb">{p.emoji}</div>
              <div className="pf-body">
                <div className="pf-name">{p.name}</div>
                <div className="pf-type">{p.type}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}