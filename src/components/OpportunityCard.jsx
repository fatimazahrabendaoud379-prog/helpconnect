function OpportunityCard({ opportunity, onJoin }) {
  return (
    <article className="opportunity-card">
      <div className="opportunity-icon">
        {opportunity.icon}
      </div>

      <span className="category">
        {opportunity.category}
      </span>

      <h3>{opportunity.title}</h3>

      <p>{opportunity.description}</p>

      <div className="opportunity-info">
        <span>📍 {opportunity.location}</span>
        <span>📅 {opportunity.date}</span>
      </div>

      <button
        className="join-button"
        onClick={() => onJoin(opportunity.title)}
      >
        Join Opportunity →
      </button>
    </article>
  );
}

export default OpportunityCard;