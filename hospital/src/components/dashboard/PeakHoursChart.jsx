const bars = [
  { label: "8 AM", height: "55%" },
  { label: "10 AM", height: "88%" },
  { label: "12 PM", height: "42%" },
  { label: "2 PM", height: "76%" },
  { label: "4 PM", height: "64%" },
  { label: "6 PM", height: "35%" },
];

export default function PeakHoursChart() {
  return (
    <section className="panel-card chart-panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Capacity</span>
          <h2>Peak hours</h2>
        </div>
        <p>Today</p>
      </div>

      <div className="bar-chart">
        {bars.map((bar) => (
          <div key={bar.label} className="bar-item">
            <div className="bar-shell">
              <div style={{ height: bar.height }} />
            </div>
            <span>{bar.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
