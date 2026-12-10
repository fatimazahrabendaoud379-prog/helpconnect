
function Dashboard() {
  const applications = [
    {
      title: "Help Children Learn",
      location: "Casablanca",
      status: "Pending"
    },
    {
      title: "Beach Cleaning Day",
      location: "Rabat",
      status: "Confirmed"
    }
  ];

  return (
    <section className="dashboard section-padding" id="dashboard">
      <div className="section-heading">
        <span className="tag">VOLUNTEER SPACE</span>
        <h2>My Dashboard</h2>
        <p>Track your volunteering activities.</p>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <h3>02</h3>
          <p>Applications</p>
        </div>

        <div className="dashboard-stat">
          <h3>01</h3>
          <p>Completed Activities</p>
        </div>

        <div className="dashboard-stat">
          <h3>08</h3>
          <p>Volunteer Hours</p>
        </div>
      </div>

      <h3 className="dashboard-title">My Applications</h3>

      <div className="applications-list">
        {applications.map((app, index) => (
          <div className="application-card" key={index}>
            <div>
              <h3>{app.title}</h3>
              <p>{app.location}</p>
            </div>
            <span className="application-status">{app.status}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
