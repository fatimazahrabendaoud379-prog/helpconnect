
function OpportunityDetails({ opportunity, onClose, onJoin }) {
  if (!opportunity) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="details-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <span className="tag">{opportunity.category}</span>

        <h2>{opportunity.title}</h2>

        <p>{opportunity.description}</p>

        <div className="details-info">
          <p><strong>Location:</strong> {opportunity.location}</p>
          <p><strong>Date:</strong> {opportunity.date}</p>
        </div>

        <button onClick={() => onJoin(opportunity)}>
          Join This Opportunity
        </button>
      </div>
    </div>
  );
}

export default OpportunityDetails;
