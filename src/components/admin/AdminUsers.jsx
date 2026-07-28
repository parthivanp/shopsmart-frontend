import { useEffect, useMemo, useState } from "react";
import { useStore } from "../../context/StoreContext";

export default function AdminUsers() {
  const {
    users,
    loadUsers,
    updateUserRole,
    deleteUser,
  } = useStore();

  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    void loadUsers();
    // loadUsers comes from context and is intentionally called once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const keyword = search.toLowerCase();

      return (
        user.name.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword)
      );
    });
  }, [users, search]);

  const handleRole = async (id) => {
    const result = await updateUserRole(id);

    if (result.success) {
      setMessage("User role updated successfully");
    } else {
      setMessage(result.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    const result = await deleteUser(id);

    if (result.success) {
      setMessage("User deleted successfully");
    } else {
      setMessage(result.message);
    }
  };

  return (
    <>
      <h1 className="section-title">
        User Management
      </h1>

      <p className="section-subtitle">
        Manage all registered users.
      </p>

      {message && (
        <div className="compare-banner">
          {message}
        </div>
      )}

      <input
        type="text"
        placeholder="Search users..."
        className="shop-search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div
        className="admin-products-box"
        style={{ marginTop: 20 }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th>Name</th>

              <th>Email</th>

              <th>Role</th>

              <th>Joined</th>

              <th>Actions</th>
            </tr>
          </thead>

          <tbody>            {filteredUsers.map((user) => (
              <tr key={user._id}>
                <td>
                  <strong>{user.name}</strong>
                </td>

                <td>{user.email}</td>

                <td>
                  <span
                    style={{
                      color:
                        user.role === "admin"
                          ? "#2563eb"
                          : "#444",
                      fontWeight: 600,
                    }}
                  >
                    {user.role.toUpperCase()}
                  </span>
                </td>

                <td>
                  {new Date(
                    user.createdAt,
                  ).toLocaleDateString()}
                </td>

                <td>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                    }}
                  >
                    <button
                      className="small-btn edit-btn"
                      onClick={() =>
                        handleRole(user._id)
                      }
                    >
                      {user.role === "admin"
                        ? "Make User"
                        : "Make Admin"}
                    </button>

                    <button
                      className="small-btn delete-btn"
                      onClick={() =>
                        handleDelete(user._id)
                      }
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredUsers.length === 0 && (
          <div
            style={{
              padding: "25px",
              textAlign: "center",
            }}
          >
            No users found.
          </div>
        )}
      </div>
    </>
  );
}
