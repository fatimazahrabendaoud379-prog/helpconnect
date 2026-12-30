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

  const totalApplications = applications.length;
  const confirmedApplications = applications.filter(
    app => app.status === "Confirmed"
  ).length;

  const pendingApplications = applications.filter(
    app => app.status === "Pending"
  ).length;

  const completedActivities = applications.filter(
    app => app.status === "Completed"
  ).length;

  return (
    <section className="dashboard section-padding" id="dashboard">

      <div className="section-heading">
        <span className="tag">VOLUNTEER SPACE</span>
        <h2>My Dashboard</h2>
        <p>Track your volunteering activities.</p>
      </div>

      {/* Statistics Cards */}
      <div className="dashboard-stats">

        <div className="dashboard-stat">
          <h3>{totalApplications.toString().padStart(2, "0")}</h3>
          <p>Total Applications</p>
        </div>

        <div className="dashboard-stat">
          <h3>{confirmedApplications.toString().padStart(2, "0")}</h3>
          <p>Confirmed</p>
        </div>

        <div className="dashboard-stat">
          <h3>{pendingApplications.toString().padStart(2, "0")}</h3>
          <p>Pending</p>
        </div>

        <div className="dashboard-stat">
          <h3>{completedActivities.toString().padStart(2, "0")}</h3>
          <p>Completed Activities</p>
        </div>

      </div>

      {/* Applications Table */}
      <h3 className="dashboard-title">My Applications</h3>

      <div className="applications-list">

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Opportunity</th>
              <th>Location</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app, index) => (
              <tr key={index}>
                <td>{app.title}</td>
                <td>{app.location}</td>
                <td>
                  <span className={`application-status ${app.status.toLowerCase()}`}>
                    {app.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

    </section>
  );
}

export default Dashboard;