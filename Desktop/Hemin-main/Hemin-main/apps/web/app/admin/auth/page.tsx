"use client";

import React, { useState, useEffect } from "react";
import { AppShell, AdminManagerLayout } from "@hemin/ui";

interface User {
  id: string;
  email: string;
  name: string;
}

interface Role {
  id: string;
  name: string;
  isAdmin: boolean;
}

interface Assignment {
  userId: string;
  roleId: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
  role: {
    id: string;
    name: string;
    isAdmin: boolean;
  };
}

export default function AuthManagerPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedRoleId, setSelectedRoleId] = useState("");
  
  const [registrationType, setRegistrationType] = useState<"assigned" | "chosen">("assigned");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const usersRes = await fetch(`${apiUrl}/api/auth/users`, { credentials: "include" });
      const rolesRes = await fetch(`${apiUrl}/api/roles`, { credentials: "include" });
      const assignmentsRes = await fetch(`${apiUrl}/api/auth/assignments`, { credentials: "include" });
      const settingsRes = await fetch(`${apiUrl}/api/settings`, { credentials: "include" });

      if (!usersRes.ok || !rolesRes.ok || !assignmentsRes.ok) {
        throw new Error("Failed to retrieve workspace data.");
      }

      const usersEnvelope = await usersRes.json();
      const rolesEnvelope = await rolesRes.json();
      const assignmentsEnvelope = await assignmentsRes.json();

      setUsers(usersEnvelope.data || []);
      setRoles(rolesEnvelope.data || []);
      setAssignments(assignmentsEnvelope.data || []);

      if (usersEnvelope.data && usersEnvelope.data.length > 0) {
        setSelectedUserId(usersEnvelope.data[0].id);
      }
      if (rolesEnvelope.data && rolesEnvelope.data.length > 0) {
        setSelectedRoleId(rolesEnvelope.data[0].id);
      }

      if (settingsRes.ok) {
        const settingsEnvelope = await settingsRes.json();
        if (settingsEnvelope.data) {
          setRegistrationType(settingsEnvelope.data.registrationType || "assigned");
        }
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAssignRole = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!selectedUserId || !selectedRoleId) {
      setError("Please select both a user and a role.");
      return;
    }

    try {
      const res = await fetch(`${apiUrl}/api/roles/users/${selectedUserId}/assign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roleId: selectedRoleId }),
        credentials: "include"
      });

      if (!res.ok) {
        const envelope = await res.json();
        throw new Error(envelope.meta?.message || "Failed to assign role.");
      }

      setSuccess("Role assigned successfully.");
      fetchData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleRevokeRole = async (userId: string, roleId: string) => {
    if (!confirm("Are you sure you want to revoke this role assignment?")) return;
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`${apiUrl}/api/auth/users/${userId}/roles/${roleId}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (!res.ok) {
        const envelope = await res.json();
        throw new Error(envelope.meta?.message || "Failed to revoke assignment.");
      }

      setSuccess("Role assignment revoked successfully.");
      fetchData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSavePolicy = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`${apiUrl}/api/settings`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registrationType }),
        credentials: "include"
      });

      if (!res.ok) {
        const envelope = await res.json();
        throw new Error(envelope.meta?.message || "Failed to update policy.");
      }

      setSuccess("Registration policy updated successfully.");
    } catch (err: any) {
      setError(err.message);
    }
  };

  const formPanel = (
    <div className="vstack gap-4">
      {/* Role Assignment Form */}
      <form onSubmit={handleAssignRole} className="vstack gap-3">
        <h3 className="h6 fw-bold mb-0 border-bottom pb-2">Assign Role</h3>
        <div>
          <label className="form-label small fw-medium" htmlFor="userSelect">Select User</label>
          <select
            id="userSelect"
            className="form-select"
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>{u.email} ({u.name})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="form-label small fw-medium" htmlFor="roleSelect">Select Role</label>
          <select
            id="roleSelect"
            className="form-select"
            value={selectedRoleId}
            onChange={(e) => setSelectedRoleId(e.target.value)}
          >
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} {r.isAdmin ? "(Super Admin)" : ""}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100 mt-1">
          <i className="bi bi-person-plus me-1"></i>Assign Role
        </button>
      </form>

      {/* Tenant Settings Form */}
      <form onSubmit={handleSavePolicy} className="vstack gap-3 border-top pt-3">
        <h3 className="h6 fw-bold mb-0 border-bottom pb-2">Registration Policy</h3>
        
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            name="regType"
            id="regAssigned"
            value="assigned"
            checked={registrationType === "assigned"}
            onChange={() => setRegistrationType("assigned")}
          />
          <label className="form-check-label ms-1 small" htmlFor="regAssigned">
            <strong>Assigned (Default)</strong>
            <div className="text-body-secondary small mt-0.5">New signups get unassigned role</div>
          </label>
        </div>

        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            name="regType"
            id="regChosen"
            value="chosen"
            checked={registrationType === "chosen"}
            onChange={() => setRegistrationType("chosen")}
          />
          <label className="form-check-label ms-1 small" htmlFor="regChosen">
            <strong>Chosen Policy</strong>
            <div className="text-body-secondary small mt-0.5">User selects from allowed roles</div>
          </label>
        </div>

        <button type="submit" className="btn btn-outline-secondary btn-sm w-100 mt-1">
          Save Settings
        </button>
      </form>
    </div>
  );

  const tablePanel = (
    <div className="table-responsive">
      {loading ? (
        <div className="text-center py-4">Loading active assignments...</div>
      ) : assignments.length === 0 ? (
        <div className="text-center text-body-secondary py-4">No active role assignments found.</div>
      ) : (
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email Address</th>
              <th>Assigned Role</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((asg) => (
              <tr key={`${asg.userId}-${asg.roleId}`}>
                <td><strong className="small">{asg.user?.name}</strong></td>
                <td><code className="small">{asg.user?.email}</code></td>
                <td>
                  <span className={`badge ${asg.role?.isAdmin ? "bg-danger-subtle text-danger" : "bg-primary-subtle text-primary"}`}>
                    {asg.role?.name}
                  </span>
                </td>
                <td className="text-end">
                  {!asg.role?.isAdmin && (
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleRevokeRole(asg.userId, asg.roleId)}
                      title="Revoke assignment"
                    >
                      <i className="bi bi-x-circle"></i>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  return (
    <AppShell workspaceSubtitle="Administration" activePath="/admin/auth">
      <div className="app-container">
        {error && <div className="alert alert-danger small py-2">{error}</div>}
        {success && <div className="alert alert-success small py-2">{success}</div>}

        <AdminManagerLayout
          title="Auth Manager"
          description="Manage active user roles and registration policies for your tenant."
          formPanel={formPanel}
          tablePanel={tablePanel}
        />
      </div>
    </AppShell>
  );
}
