const stats = [
  { title: "Total Clients", value: "128" },
  { title: "Appointments", value: "42" },
  { title: "Revenue", value: "$8,450" },
];

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="card" key={stat.title}>
            <div className="card-title">{stat.title}</div>
            <div className="card-value">{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;

