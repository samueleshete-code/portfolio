"use client";

import React, { useState, useEffect } from "react";
import { AppShell, AdminManagerLayout } from "@hemin/ui";

interface Role {
  id: string;
  name: string;
  selectableOnRegistration: boolean;
  isAdmin: boolean;
  deletedAt?: string | null;
}

export default function RoleCreatorPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [roleName, setRoleName] = useState("");
  const [selectableOnReg, setSelectableOnReg] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showTrash, setShowTrash] = useState(false);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  const fetchRoles = () => {
    setLoading(true);
    fetch(`${apiUrl}/api/roles${showTrash ? "?trashed=true" : ""}`, { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load roles.");
        return res.json();
      })
      .then((envelope) => {
        setRoles(envelope.data || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRoles();
  }, [showTrash]);

  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`${apiUrl}/api/roles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: roleName, selectableOnRegistration: selectableOnReg }),
        credentials: "include"
      });

      const envelope = await res.json();
      if (!res.ok) {
        throw new Error(envelope.meta?.message || "Failed to create role.");
      }

      setSuccess(`Role '${roleName}' created successfully.`);
      setRoleName("");
      setSelectableOnReg(false);
      fetchRoles();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteRole = async (id: string) => {
    if (!confirm("Move this role to Trash?")) return;
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`${apiUrl}/api/roles/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (!res.ok) {
        const envelope = await res.json();
        throw new Error(envelope.meta?.message || "Failed to delete role.");
      }

      setSuccess("Role moved to Trash.");
      fetchRoles();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleTrashAction = async (id: string, action: "restore" | "permanent") => {
    if (action === "permanent" && !confirm("Permanently delete this role? This cannot be undone.")) return;
    const res = await fetch(`${apiUrl}/api/roles/${id}/${action}`, {
      method: action === "restore" ? "POST" : "DELETE",
      credentials: "include"
    });
    const envelope = await res.json();
    if (!res.ok) return setError(envelope.meta?.message || "Role action failed.");
    setSuccess(action === "restore" ? "Role restored." : "Role permanently deleted.");
    fetchRoles();
  };

  const formPanel = (
    <form onSubmit={handleCreateRole} className="vstack gap-3">
      <div>
        <label className="form-label small fw-medium" htmlFor="roleName">Role Name</label>
        <input
          id="roleName"
          type="text"
          className="form-control"
          placeholder="e.g. Warehouse Supervisor"
          value={roleName}
          onChange={(e) => setRoleName(e.target.value)}
          required
        />
      </div>

      <div className="form-check form-switch">
        <input
          className="form-check-input"
          type="checkbox"
          id="selectableOnReg"
          checked={selectableOnReg}
          onChange={(e) => setSelectableOnReg(e.target.checked)}
        />
        <label className="form-check-label small" htmlFor="selectableOnReg">
          Selectable on registration
        </label>
      </div>

      <button type="submit" className="btn btn-primary w-100 mt-2">
        <i className="bi bi-shield-plus me-1"></i>Create Role
      </button>
    </form>
  );

  const tablePanel = (
    <div className="table-responsive">
      {loading ? (
        <div className="text-center py-4">Loading roles...</div>
      ) : (
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr>
              <th>Role Name</th>
              <th>Selectable on Reg</th>
              <th>Admin Status</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td className="fw-bold">{role.name}</td>
                <td>
                  <span className={`badge ${role.selectableOnRegistration ? "bg-success-subtle text-success" : "bg-secondary-subtle text-secondary"}`}>
                    {role.selectableOnRegistration ? "Yes" : "No"}
                  </span>
                </td>
                <td>
                  <span className={`badge ${role.isAdmin ? "bg-danger-subtle text-danger" : "bg-info-subtle text-info"}`}>
                    {role.isAdmin ? "Super Admin" : "Regular"}
                  </span>
                </td>
                <td className="text-end">
                  {!role.isAdmin && !showTrash && (
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDeleteRole(role.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  )}
                  {!role.isAdmin && showTrash && <div className="btn-group">
                    <button className="btn btn-outline-success btn-sm" onClick={() => handleTrashAction(role.id, "restore")}>Restore</button>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => handleTrashAction(role.id, "permanent")}>Delete forever</button>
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
    <AppShell workspaceSubtitle="Administration" activePath="/admin/roles">
      <div className="app-container">
        {error && <div className="alert alert-danger small py-2">{error}</div>}
        {success && <div className="alert alert-success small py-2">{success}</div>}
        <div className="form-check form-switch mb-3">
          <input className="form-check-input" type="checkbox" checked={showTrash} onChange={(event) => setShowTrash(event.target.checked)} id="roleTrash" />
          <label className="form-check-label" htmlFor="roleTrash">Show Trash</label>
        </div>

        <AdminManagerLayout
          title="Role Creator"
          description="Create and manage application roles inside your tenant workspace."
          formPanel={formPanel}
          tablePanel={tablePanel}
        />
      </div>
    </AppShell>
  );
}
