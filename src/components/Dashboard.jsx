function Dashboard() {
  const applications = [
    {
      id: 1,
      title: "Help Children Learn",
      category: "Education",
      location: "Casablanca",
      date: "12 Dec 2026",
      status: "Pending"
    },
    {
      id: 2,
      title: "Beach Cleaning Day",
      category: "Environment",
      location: "Rabat",
      date: "15 Dec 2026",
      status: "Confirmed"
    },
    {
      id: 3,
      title: "Food Distribution",
      category: "Community",
      location: "Casablanca",
      date: "18 Dec 2026",
      status: "Completed"
    },
    {
      id: 4,
      title: "Visit Elderly People",
      category: "Social",
      location: "Mohammedia",
      date: "20 Dec 2026",
      status: "Pending"
    }
  ];

  const total = applications.length;
  const confirmed = applications.filter(
    app => app.status === "Confirmed"
  ).length;

  const pending = applications.filter(
    app => app.status === "Pending"
  ).length;

  const completed = applications.filter(
    app => app.status === "Completed"
  ).length;

  const completionRate = total
    ? Math.round((completed / total) * 100)
    : 0;

  return (
    <section className="dashboard section-padding" id="dashboard">

      <div className="section-heading">
        <span className="tag">VOLUNTEER SPACE</span>
        <h2>My Dashboard</h2>
        <p>Welcome back! Here is your volunteering overview.</p>
      </div>

      {/* Statistics */}
      <div className="dashboard-stats">

        <div className="dashboard-stat">
          <span>Total Applications</span>
          <h3>{total.toString().padStart(2, "0")}</h3>
          <p>All your applications</p>
        </div>

        <div className="dashboard-stat">
          <span>Confirmed</span>
          <h3>{confirmed.toString().padStart(2, "0")}</h3>
          <p>Approved applications</p>
        </div>

        <div className="dashboard-stat">
          <span>Pending</span>
          <h3>{pending.toString().padStart(2, "0")}</h3>
          <p>Waiting for approval</p>
        </div>

        <div className="dashboard-stat">
          <span>Completed</span>
          <h3>{completed.toString().padStart(2, "0")}</h3>
          <p>Finished activities</p>
        </div>

      </div>

      {/* Progress */}
      <div className="dashboard-progress">
        <div className="progress-header">
          <div>
            <h3>My Progress</h3>
            <p>Completed volunteering activities</p>
          </div>

          <strong>{completionRate}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>

      {/* Applications */}
      <div className="dashboard-table-section">

        <div className="dashboard-table-header">
          <div>
            <h3>My Applications</h3>
            <p>Overview of your volunteering requests</p>
          </div>

          <span>{total} Applications</span>
        </div>

        <div className="applications-list">
          <table className="dashboard-table">

            <thead>
              <tr>
                <th>Opportunity</th>
                <th>Category</th>
                <th>Location</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {applications.map(app => (
                <tr key={app.id}>
                  <td>{app.title}</td>
                  <td>{app.category}</td>
                  <td>{app.location}</td>
                  <td>{app.date}</td>
                  <td>
                    <span
                      className={`application-status ${app.status.toLowerCase()}`}
                    >
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>

    </section>
  );
}

export default Dashboard;