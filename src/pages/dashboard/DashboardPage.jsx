import "./DashboardPage.css";

function DashboardPage() {
  const summary = [
    { title: "Customers", total: 24 },
    { title: "Products", total: 58 },
    { title: "Sales", total: 17 },
  ];

  return (
    <div id="id_dashboard" className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>

      <div className="dashboard-cards">
        {summary.map((item) => (
          <div className="dashboard-card" key={item.title}>
            <h3 className="card-title">{item.title}</h3>
            <p className="card-total">{item.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;