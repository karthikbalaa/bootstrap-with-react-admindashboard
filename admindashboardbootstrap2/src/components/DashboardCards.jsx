export default function DashboardCards({ users }) {
  const admins = users.filter((u) => u.role === "Admin").length;
  const total = users.length;

  return (
    <div className="row mb-4">
      <div className="col-md-4">
        <div className="card text-bg-primary">
          <div className="card-body">
            <h5>Total Users</h5>
            <h3>{total}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card text-bg-success">
          <div className="card-body">
            <h5>Admins</h5>
            <h3>{admins}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
