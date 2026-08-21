"use client";

import React, { use, useEffect, useState } from "react";
import { AppShell, UserIdentity } from "@hemin/ui";
import {
  allModuleManifests,
  getModuleManifest,
  modulePageLoaders,
  type ModulePage
} from "../../../lib/moduleManifests";

interface ModulePageProps {
  params: Promise<{ module: string; route?: string[] }>;
}

export default function ModuleDynamicPage({ params }: ModulePageProps) {
  const resolved = use(params);
  const moduleId = resolved.module;
  const activePath = `/${[moduleId, ...(resolved.route || [])].join("/")}`;
  const manifest = getModuleManifest(moduleId);
  const [identity, setIdentity] = useState<UserIdentity | null>(null);
  const [ModuleContent, setModuleContent] = useState<ModulePage | null>(null);
  const [activeModules, setActiveModules] = useState<Set<string> | null>(null);

  useEffect(() => {
    const loader = modulePageLoaders[moduleId];
    if (loader) loader().then((loaded) => setModuleContent(() => loaded.default));
    const apiRoot = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
    fetch(`${apiRoot}/api/modules`, { credentials: "include" })
      .then((response) => response.json())
      .then((payload) => setActiveModules(new Set((payload.data || []).map((item: { id: string }) => item.id))))
      .catch(() => setActiveModules(new Set()));
  }, [moduleId]);

  const isActive = activeModules?.has(moduleId) === true;
  const hasAccess = isActive && (identity?.isAdmin || identity?.grantedModules.includes(moduleId));
  return (
    <AppShell
      workspaceSubtitle={`${manifest?.name || moduleId} workspace`}
      activeModuleId={manifest ? moduleId : undefined}
      activePath={activePath}
      modules={allModuleManifests}
      onUserLoaded={setIdentity}
    >
      {!identity || !activeModules ? <Loading /> : !manifest || !isActive ? (
        <Message icon="bi-plug" title="Module unavailable" body="Its plugin folder is not installed." />
      ) : !hasAccess ? (
        <Message icon="bi-shield-x" title="No access" body={`Your role does not grant access to ${manifest.name}.`} />
      ) : ModuleContent ? (
        <ModuleContent route={activePath} />
      ) : (
        <Message icon="bi-box" title={manifest.name} body="This module has no web workspace entrypoint yet." />
      )}
    </AppShell>
  );
}

function Loading() {
  return <div className="d-flex justify-content-center py-5"><div className="spinner-border spinner-border-sm" role="status"><span className="visually-hidden">Loading</span></div></div>;
}

function Message({ icon, title, body }: { icon: string; title: string; body: string }) {
  return <div className="d-flex justify-content-center py-5 text-center"><div className="card border-0 shadow-sm p-5" style={{ maxWidth: 480 }}>
    <i className={`bi ${icon} fs-1 text-body-secondary`}></i><h1 className="h5 mt-3">{title}</h1><p className="text-body-secondary">{body}</p>
    <a className="btn btn-outline-secondary" href="/dashboard">Back to Overview</a>
  </div></div>;
}
