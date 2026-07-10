const ITEMS = [
  "Web Design", "HTML / CSS", "React JS", "Bootstrap",
  "Figma", "Firebase", "Responsive Design", "UI / UX", "Freelance",
];

export default function Ticker() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="ticker">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">{item}</span>
        ))}
      </div>
    </div>
  );
}