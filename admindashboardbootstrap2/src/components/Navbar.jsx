export default function Navbar({ role, setRole }) {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">Admin Dashboard</span>

      <select
        className="form-select w-auto"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>
    </nav>
  );
}
