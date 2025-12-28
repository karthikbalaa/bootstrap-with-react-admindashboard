export default function UserTable({ users }) {
  return (
    <table className="table table-striped table-responsive">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Role</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.role}</td>
            <td>
              <span
                className={`badge ${
                  user.active ? "bg-success" : "bg-secondary"
                }`}
              >
                {user.active ? "Active" : "Inactive"}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
