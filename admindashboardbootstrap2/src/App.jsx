import { useState } from "react";
import Navbar from "./components/Navbar";
import DashboardCards from "./components/DashboardCards";
import UserTable from "./components/UserTable";
import usersData from "./data/users";

export default function App() {
  const [role, setRole] = useState("admin"); // admin | user
  const [search, setSearch] = useState("");

  const filteredUsers = usersData.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar role={role} setRole={setRole} />

      <div className="container mt-4">
        <DashboardCards users={usersData} />

        <input
          className="form-control my-3"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {role === "admin" ? (
          <UserTable users={filteredUsers} />
        ) : (
          <p className="text-danger">
            Access restricted to Admins only
          </p>
        )}
      </div>
    </>
  );
}
