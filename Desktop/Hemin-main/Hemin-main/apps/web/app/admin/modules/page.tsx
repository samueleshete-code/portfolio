"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AppShell } from "@hemin/ui";

type ModuleInfo = {
  id: string;
  name: string;
  core?: boolean;
  owner?: string;
  layer?: string;
  state?: { codePresent: boolean; isActive: boolean; deletedAt?: string | null } | null;
};

const apiRoot = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export default function ModuleManagerPage() {
  const [modules, setModules] = useState<ModuleInfo[]>([]);
  const [showTrash, setShowTrash] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    fetch(`${apiRoot}/api/modules${showTrash ? "?trashed=true" : ""}`, { credentials: "include" })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.meta?.message || "Failed to load modules.");
        setModules(payload.data || []);
      })
      .catch((reason) => setError(reason.message));
  }, [showTrash]);

  useEffect(() => { load(); }, [load]);

  async function action(id: string, kind: "trash" | "restore" | "permanent") {
    if (kind !== "restore" && !confirm(kind === "permanent" ? "Delete this module registration permanently?" : "Move this module to Trash?")) return;
    const suffix = kind === "trash" ? "" : `/${kind}`;
    const response = await fetch(`${apiRoot}/api/modules/${id}${suffix}`, {
      method: kind === "restore" ? "POST" : "DELETE",
      credentials: "include"
    });
    const payload = await response.json();
    if (!response.ok) return setError(payload.meta?.message || "Module action failed.");
    load();
  }

  return (
    <AppShell workspaceSubtitle="Administration" activePath="/admin/modules">
      <div className="app-container">
        <div className="d-flex justify-content-between align-items-start mb-4">
          <div><h1 className="h2 fw-bold">Module manager</h1><p className="text-body-secondary">Folder-discovered plugins; removing code mutes data without deleting it.</p></div>
          <div className="form-check form-switch"><input id="moduleTrash" className="form-check-input" type="checkbox" checked={showTrash} onChange={(event) => setShowTrash(event.target.checked)} /><label htmlFor="moduleTrash">Show Trash</label></div>
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">
          {modules.map((module) => <div className="col" key={module.id}><div className="card h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between"><h2 className="h5">{module.name}</h2><span className={`badge ${module.core ? "bg-danger" : module.state?.codePresent ? "bg-success" : "bg-secondary"}`}>{module.core ? "Core" : module.state?.codePresent ? "Installed" : "Code absent"}</span></div>
              <div className="small text-body-secondary">Owner: {module.owner || "Unavailable"} · Layer: {module.layer || "plugin"}</div>
            </div>
            <div className="card-footer bg-transparent d-flex justify-content-end gap-2">
              {!showTrash && <><a href={`/${module.id}`} className="btn btn-sm btn-outline-primary">Open</a>{!module.core && <button className="btn btn-sm btn-outline-danger" onClick={() => action(module.id, "trash")}>Trash</button>}</>}
              {showTrash && module.state?.deletedAt && <><button className="btn btn-sm btn-outline-success" onClick={() => action(module.id, "restore")}>Restore</button>{!module.state.codePresent && <button className="btn btn-sm btn-outline-danger" onClick={() => action(module.id, "permanent")}>Delete forever</button>}</>}
            </div>
          </div></div>)}
        </div>
      </div>
    </AppShell>
  );
}
