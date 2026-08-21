"use client";

import React, { useEffect, useState } from "react";
import { AppShell, UserIdentity } from "@hemin/ui";
import { allModuleManifests, ModuleManifest } from "../../lib/moduleManifests";

function getModuleIcon(manifest: ModuleManifest): string {
  return manifest.navigation?.icon?.replace("bi-", "") || "cpu";
}

export default function OverviewPage() {
  const [grantedModules, setGrantedModules] = useState<string[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [installedModules, setInstalledModules] = useState<ModuleManifest[]>([]);

  useEffect(() => {
    const apiRoot = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
    fetch(`${apiRoot}/api/modules`, { credentials: "include" })
      .then((response) => response.json())
      .then((payload) => setInstalledModules(payload.data || []))
      .catch(() => setInstalledModules([]));
  }, []);

  const handleUserLoaded = (user: UserIdentity) => {
    setIsAdmin(user.isAdmin === true);
    setGrantedModules(user.grantedModules || []);
    setLoaded(true);
  };

  const accessibleModules = installedModules.filter(
    (m) => isAdmin || grantedModules.includes(m.id)
  );

  return (
    <AppShell
      workspaceSubtitle="Overview"
      activeModuleId={undefined}
      activePath="/dashboard"
      modules={allModuleManifests}
      onUserLoaded={handleUserLoaded}
    >
      <div className="container-fluid py-4">
        {/* Welcome Banner */}
        <div className="card border-0 bg-primary text-white p-4 mb-4 rounded-4 shadow-sm">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h1 className="fw-bold mb-2">Welcome to Hemin ERP</h1>
              <p className="lead mb-0 text-white-50">
                Your unified enterprise resource planning platform. Select a module workspace below.
              </p>
            </div>
            <div className="col-md-4 text-end d-none d-md-block">
              <i className="bi bi-rocket-takeoff text-white" style={{ fontSize: "5rem", opacity: 0.3 }}></i>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-3 rounded-3">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <div className="small text-muted mb-1">Active tenant</div>
                  <div className="h5 mb-0 fw-bold">Hemin Business plc</div>
                </div>
                <div className="bg-primary-subtle text-primary p-2 rounded-3"><i className="bi bi-briefcase"></i></div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-3 rounded-3">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <div className="small text-muted mb-1">System status</div>
                  <div className="h5 mb-0 fw-bold text-success">Healthy</div>
                </div>
                <div className="bg-success-subtle text-success p-2 rounded-3"><i className="bi bi-check-circle"></i></div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-3 rounded-3">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <div className="small text-muted mb-1">Accessible modules</div>
                  <div className="h5 mb-0 fw-bold">
                    {loaded ? `${accessibleModules.length} Workspaces` : "..."}
                  </div>
                </div>
                <div className="bg-info-subtle text-info p-2 rounded-3"><i className="bi bi-cpu"></i></div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-3 rounded-3">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <div className="small text-muted mb-1">Database</div>
                  <div className="h5 mb-0 fw-bold">PostgreSQL v16</div>
                </div>
                <div className="bg-warning-subtle text-warning p-2 rounded-3"><i className="bi bi-database"></i></div>
              </div>
            </div>
          </div>
        </div>

        {/* Modules Grid */}
        <h2 className="h4 fw-bold mb-3">Enterprise Workspaces</h2>
        {!loaded ? (
          <div className="text-center py-5 text-body-secondary">
            <div className="spinner-border spinner-border-sm me-2" role="status"></div>
            Loading workspaces...
          </div>
        ) : accessibleModules.length === 0 ? (
          <div className="card border-0 shadow-sm p-5 text-center rounded-3">
            <i className="bi bi-lock text-body-secondary mb-3" style={{ fontSize: "3rem" }}></i>
            <h3 className="h5 fw-bold mb-2">No accessible modules</h3>
            <p className="text-body-secondary mb-0">
              Your role does not grant access to any ERP modules. Contact your administrator.
            </p>
          </div>
        ) : (
          <div className="row g-3">
            {accessibleModules.map((m) => (
              <div className="col-md-4" key={m.id}>
                <a
                  href={`/${m.id}`}
                  className="card border-0 shadow-sm h-100 p-3 text-decoration-none rounded-3 text-body"
                  style={{ transition: "transform 0.15s", cursor: "pointer" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div className="d-flex align-items-start gap-3">
                    <div className="bg-light p-3 rounded-3 text-primary">
                      <i className={`bi bi-${getModuleIcon(m)} fs-4`}></i>
                    </div>
                    <div>
                      <h3 className="h6 fw-bold mb-1">{m.name}</h3>
                      <p className="small text-muted mb-0">
                        {m.permissions.length} permission{m.permissions.length !== 1 ? "s" : ""} defined
                      </p>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
