"use client";

import React, { useState, useEffect } from "react";
import { AppShell, AdminManagerLayout } from "@hemin/ui";

interface Role {
  id: string;
  name: string;
  isAdmin: boolean;
}

interface Permission {
  id: string;
  module: string;
  action: string;
}

export default function PermissionManagerPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [selectedRoleId, setSelectedRoleId] = useState("");
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [rolePermissions, setRolePermissions] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const rolesRes = await fetch(`${apiUrl}/api/roles`, { credentials: "include" });
      const permsRes = await fetch(`${apiUrl}/api/roles/permissions/all`, { credentials: "include" });

      if (!rolesRes.ok || !permsRes.ok) throw new Error("Failed to load roles or permissions.");

      const rolesEnvelope = await rolesRes.json();
      const permsEnvelope = await permsRes.json();

      setRoles(rolesEnvelope.data || []);
      setPermissions(permsEnvelope.data || []);

      if (rolesEnvelope.data && rolesEnvelope.data.length > 0) {
        setSelectedRoleId(rolesEnvelope.data[0].id);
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

  const fetchRolePermissions = async (roleId: string) => {
    if (!roleId) return;
    setError("");
    try {
      // Find the selected role from state to see if it is an admin
      const roleObj = roles.find((r) => r.id === roleId);
      if (roleObj?.isAdmin) {
        // Super Admin has all permissions, check all boxes
        const allIds = new Set(permissions.map((p) => p.id));
        setRolePermissions(allIds);
        return;
      }

      // Fetch specific permissions from backend for this role
      const res = await fetch(`${apiUrl}/api/roles`, { credentials: "include" });
      const envelope = await res.json();
      const role = envelope.data?.find((r: any) => r.id === roleId);

      const assignedIds = new Set<string>();
      if (role && role.rolePermissions) {
        role.rolePermissions.forEach((rp: any) => {
          assignedIds.add(rp.permissionId);
        });
      }
      setRolePermissions(assignedIds);
    } catch (err: any) {
      setError("Failed to fetch permissions for the selected role.");
    }
  };

  useEffect(() => {
    fetchRolePermissions(selectedRoleId);
  }, [selectedRoleId, roles, permissions]);

  const togglePermission = (id: string) => {
    // If it's a super admin role, permissions are locked/read-only
    const roleObj = roles.find((r) => r.id === selectedRoleId);
    if (roleObj?.isAdmin) return;

    setRolePermissions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSavePermissions = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!selectedRoleId) {
      setError("Please select a role first.");
      return;
    }

    const roleObj = roles.find((r) => r.id === selectedRoleId);
    if (roleObj?.isAdmin) {
      setError("Super Admin permissions cannot be modified (they are automatically granted all access).");
      return;
    }

    try {
      const res = await fetch(`${apiUrl}/api/roles/${selectedRoleId}/permissions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ permissionIds: Array.from(rolePermissions) }),
        credentials: "include"
      });

      if (!res.ok) {
        const envelope = await res.json();
        throw new Error(envelope.meta?.message || "Failed to save permissions.");
      }

      setSuccess("Permissions updated successfully.");
    } catch (err: any) {
      setError(err.message);
    }
  };

  // Group permissions by module dynamically
  const permissionsByModule: Record<string, Permission[]> = {};
  permissions.forEach((perm) => {
    if (!permissionsByModule[perm.module]) {
      permissionsByModule[perm.module] = [];
    }
    permissionsByModule[perm.module].push(perm);
  });

  /** Check if the selected role has ANY permissions in a module (= has module access) */
  const hasModuleAccess = (moduleName: string): boolean => {
    const modulePerms = permissionsByModule[moduleName] || [];
    return modulePerms.some((p) => rolePermissions.has(p.id));
  };

  /** Toggle all permissions for a module: grant all if any are missing, revoke all if all are granted */
  const toggleAllModulePermissions = (moduleName: string) => {
    const roleObj = roles.find((r) => r.id === selectedRoleId);
    if (roleObj?.isAdmin) return;

    const modulePerms = permissionsByModule[moduleName] || [];
    const allGranted = modulePerms.every((p) => rolePermissions.has(p.id));

    setRolePermissions((prev) => {
      const next = new Set(prev);
      if (allGranted) {
        // Revoke all
        modulePerms.forEach((p) => next.delete(p.id));
      } else {
        // Grant all
        modulePerms.forEach((p) => next.add(p.id));
      }
      return next;
    });
  };

  const selectedRole = roles.find((r) => r.id === selectedRoleId);

  const formPanel = (
    <form onSubmit={handleSavePermissions} className="vstack gap-3">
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

      <button
        type="submit"
        className="btn btn-primary w-100 mt-2"
        disabled={selectedRole?.isAdmin}
      >
        <i className="bi bi-save me-1"></i>Save Assignments
      </button>

      {selectedRole?.isAdmin && (
        <div className="alert alert-info small mb-0 py-2 mt-2">
          Super Admins automatically inherit all module permissions.
        </div>
      )}
    </form>
  );

  const tablePanel = (
    <div>
      {loading ? (
        <div className="text-center py-4">Loading permissions matrix...</div>
      ) : Object.keys(permissionsByModule).length === 0 ? (
        <div className="text-center text-body-secondary py-4">No active module permissions registered.</div>
      ) : (
        <div className="accordion" id="matrixAccordion">
          {Object.keys(permissionsByModule).map((modName) => (
            <div className="accordion-item" key={modName}>
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed py-2"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#matrix-collapse-${modName}`}
                >
                  <div className="d-flex align-items-center gap-2">
                    <span className="fw-bold">{modName.toUpperCase()}</span>
                    <span className="badge bg-primary-subtle text-primary small">
                      {permissionsByModule[modName].length} Perms
                    </span>
                    {hasModuleAccess(modName) ? (
                      <span className="badge bg-success-subtle text-success small">
                        <i className="bi bi-check-circle me-1"></i>Access
                      </span>
                    ) : (
                      <span className="badge bg-secondary-subtle text-secondary small">
                        <i className="bi bi-x-circle me-1"></i>No access
                      </span>
                    )}
                  </div>
                </button>
              </h2>
              <div
                id={`matrix-collapse-${modName}`}
                className="accordion-collapse collapse"
                data-bs-parent="#matrixAccordion"
              >
                <div className="accordion-body">
                  {!selectedRole?.isAdmin && (
                    <div className="mb-3">
                      <button
                        type="button"
                        className={`btn btn-sm ${permissionsByModule[modName].every((p) => rolePermissions.has(p.id)) ? "btn-outline-danger" : "btn-outline-success"}`}
                        onClick={() => toggleAllModulePermissions(modName)}
                      >
                        <i className={`bi ${permissionsByModule[modName].every((p) => rolePermissions.has(p.id)) ? "bi-x-circle" : "bi-check-circle"} me-1`}></i>
                        {permissionsByModule[modName].every((p) => rolePermissions.has(p.id)) ? "Revoke all" : "Grant all"}
                      </button>
                    </div>
                  )}
                  <div className="row row-cols-2 row-cols-md-3 g-3">
                    {permissionsByModule[modName].map((perm) => (
                      <div className="col" key={perm.id}>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`perm-${perm.id}`}
                            checked={rolePermissions.has(perm.id)}
                            onChange={() => togglePermission(perm.id)}
                            disabled={selectedRole?.isAdmin}
                          />
                          <label className="form-check-label small" htmlFor={`perm-${perm.id}`}>
                            {perm.action}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <AppShell workspaceSubtitle="Administration" activePath="/admin/permissions">
      <div className="app-container">
        {error && <div className="alert alert-danger small py-2">{error}</div>}
        {success && <div className="alert alert-success small py-2">{success}</div>}

        <AdminManagerLayout
          title="Permission Manager"
          description="Map module actions to administrative and functional roles dynamically."
          formPanel={formPanel}
          tablePanel={tablePanel}
        />
      </div>
    </AppShell>
  );
}
