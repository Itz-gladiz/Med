export default function ResourceLayout({ hero, stats, children }) {
  return (
    <div className="resource-page">
      {/* Hero Section */}
      {hero && (
        <section className="resource-hero">
          <div className="hero-content">{hero}</div>
        </section>
      )}

      {/* Stats Section */}
      {stats && (
        <section className="resource-stats">
          <div className="stats-grid">{stats}</div>
        </section>
      )}

      {/* Main Data Panel */}
      <section className="data-panel">
        <div className="panel-content">{children}</div>
      </section>
    </div>
  );
}
