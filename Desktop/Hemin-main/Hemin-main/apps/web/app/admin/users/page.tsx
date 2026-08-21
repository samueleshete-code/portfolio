"use client";

import React, { useState, useEffect } from "react";
import { AppShell, AdminManagerLayout } from "@hemin/ui";

interface User {
  id: string;
  email: string;
  name: string;
  isActive: boolean;
  userRoles: Array<{ role: { name: string } }>;
  deletedAt?: string | null;
}
export default function UserManagerPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [tempPassword, setTempPassword] = useState("");
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showTrash, setShowTrash] = useState(false);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  const fetchUsers = () => {
    setLoading(true);
    fetch(`${apiUrl}/api/auth/users${showTrash ? "?trashed=true" : ""}`, { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load user accounts.");
        return res.json();
      })
      .then((envelope) => {
        setUsers(envelope.data || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, [showTrash]);

  const handleInviteUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setTempPassword("");

    try {
      const res = await fetch(`${apiUrl}/api/auth/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
        credentials: "include"
      });

      const envelope = await res.json();
      if (!res.ok) {
        throw new Error(envelope.meta?.message || "Failed to invite user.");
      }
      setSuccess(`User invited successfully.`);
      setTempPassword(envelope.data.tempPassword);
      setEmail("");
      setName("");
      fetchUsers();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleTrashAction = async (id: string, action: "trash" | "restore" | "permanent") => {
    if (action !== "restore" && !confirm(action === "permanent" ? "Permanently delete this user?" : "Move this user to Trash?")) return;
    const suffix = action === "trash" ? "" : `/${action}`;
    const res = await fetch(`${apiUrl}/api/auth/users/${id}${suffix}`, {
      method: action === "restore" ? "POST" : "DELETE",
      credentials: "include"
    });
    const envelope = await res.json();
    if (!res.ok) return setError(envelope.meta?.message || "User action failed.");
    setSuccess(action === "restore" ? "User restored." : action === "trash" ? "User moved to Trash." : "User permanently deleted.");
    fetchUsers();
  };
  
  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    setError("");
    setSuccess("");
    const newStatus = !currentStatus;

    try {
      const res = await fetch(`${apiUrl}/api/auth/users/${id}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: newStatus }),
        credentials: "include"
      });

      if (!res.ok) {
        const envelope = await res.json();
        throw new Error(envelope.meta?.message || "Failed to update user status.");
      }

      setSuccess(`User status updated to ${newStatus ? "Active" : "Deactivated"}.`);
      fetchUsers();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const formPanel = (
    <form onSubmit={handleInviteUser} className="vstack gap-3">
      <h3 className="h6 fw-bold mb-0 border-bottom pb-2">Invite New User</h3>
      <div>
        <label className="form-label small fw-medium" htmlFor="name">Full Name</label>
        <input
          id="name"
          type="text"
          className="form-control"
          placeholder="e.g. Abebe Kebede"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="form-label small fw-medium" htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          className="form-control"
          placeholder="e.g. abebe@hemin.dev"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn btn-primary w-100 mt-2">
        <i className="bi bi-person-plus-fill me-1"></i>Invite User
      </button>
    </form>
  );

  const tablePanel = (
    <div className="table-responsive">
      {loading ? (
        <div className="text-center py-4">Loading tenant users...</div>
      ) : users.length === 0 ? (
        <div className="text-center text-body-secondary py-4">No users found.</div>
      ) : (
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Assigned Roles</th>
              <th>Status</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td className="fw-bold">{user.name}</td>
                <td><code>{user.email}</code></td>
                <td>
                  {user.userRoles.length > 0 ? (
                    user.userRoles.map((ur) => (
                      <span key={ur.role.name} className="badge bg-secondary-subtle text-secondary me-1">
                        {ur.role.name}
                      </span>
                    ))
                  ) : (
                    <span className="badge bg-warning-subtle text-warning">No Roles</span>
                  )}
                </td>
                <td>
                  <span className={`badge ${user.isActive ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}`}>
                    {user.isActive ? "Active" : "Deactivated"}
                  </span>
                </td>
                <td className="text-end">
                  {!showTrash && <><button
                    className={`btn btn-sm ${user.isActive ? "btn-outline-danger" : "btn-outline-success"}`}
                    onClick={() => handleToggleStatus(user.id, user.isActive)}
                    title={user.isActive ? "Deactivate User" : "Activate User"}
                  >
                    <i className={`bi bi-${user.isActive ? "person-x-fill" : "person-check-fill"}`}></i>
                  </button>
                  <button className="btn btn-sm btn-outline-danger ms-1" onClick={() => handleTrashAction(user.id, "trash")} title="Move to Trash">
                    <i className="bi bi-trash"></i>
                  </button></>}
                  {showTrash && <div className="btn-group">
                    <button className="btn btn-sm btn-outline-success" onClick={() => handleTrashAction(user.id, "restore")}>Restore</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleTrashAction(user.id, "permanent")}>Delete forever</button>
                  </div>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  return (
    <AppShell workspaceSubtitle="Administration" activePath="/admin/users">
      <div className="app-container">
        {error && <div className="alert alert-danger small py-2">{error}</div>}
        {success && <div className="alert alert-success small py-2">{success}</div>}
        <div className="form-check form-switch mb-3">
          <input className="form-check-input" type="checkbox" checked={showTrash} onChange={(event) => setShowTrash(event.target.checked)} id="userTrash" />
          <label className="form-check-label" htmlFor="userTrash">Show Trash</label>
        </div>

        {/* Highlight temporary password alert if available (one-time display only, never saved in localStorage/session) */}
        {tempPassword && (
          <div className="alert alert-warning border-warning border-2 p-3 mb-4">
            <h4 className="alert-heading h6 fw-bold mb-1">
              <i className="bi bi-exclamation-triangle-fill me-1"></i>One-Time Temporary Password Generated
            </h4>
            <p className="mb-2 small">
              Copy this temporary password now. It will never be displayed again, and the system stores only its cryptographic hash.
            </p>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-key-fill"></i></span>
              <input
                type="text"
                className="form-control fw-bold"
                value={tempPassword}
                readOnly
                onClick={(e) => (e.target as HTMLInputElement).select()}
              />
            </div>
          </div>
        )}
        <AdminManagerLayout
          title="User Manager"
          description="Create accounts, invite members, and manage status deactivations inside this tenant."
          formPanel={formPanel}
          tablePanel={tablePanel}
        />
      </div>
    </AppShell>
  );
}
