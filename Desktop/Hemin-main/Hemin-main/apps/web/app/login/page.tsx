"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@hemin.dev");
  const [password, setPassword] = useState("HeminDev2026!");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
    fetch(`${apiUrl}/api/auth/me`, { credentials: "include" })
      .then((res) => {
        if (res.ok) {
          router.push("/dashboard");
        }
      })
      .catch(() => {});
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

    try {
      const res = await fetch(`${apiUrl}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include" // Enforce browser set-cookie transmission
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.meta?.message || data?.message || "Invalid credentials.");
      }

      // No localStorage writes for session/user details
      router.push("/dashboard");
    } catch (err: unknown) {
      const isNetworkError = err instanceof TypeError;
      setError(
        isNetworkError
          ? "The Hemin API is not ready. Start Hemin ERP, wait for the ready message, then try again."
          : err instanceof Error ? err.message : "Login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-body-tertiary">
      <div className="card shadow-sm border-0" style={{ maxWidth: "400px", width: "100%" }}>
        <div className="card-body p-4">
          <div className="d-flex align-items-center gap-2 mb-4">
            <div className="brand-badge" style={{ width: "32px", height: "32px", fontSize: "1rem" }}>H</div>
            <h1 className="h4 mb-0 fw-bold">Hemin ERP</h1>
          </div>

          <h2 className="h5 mb-1">Sign in to your account</h2>
          <p className="text-body-secondary small mb-4">Enter email and password</p>

          {error && <div className="alert alert-danger small py-2">{error}</div>}

          <form onSubmit={handleLogin} className="vstack gap-3">
            <div>
              <label className="form-label small fw-medium" htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="form-label small fw-medium" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 mt-2" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="mt-4 pt-3 border-top text-center small text-body-secondary">
            Dev Admin: <code>admin@hemin.dev</code> / <code>HeminDev2026!</code>
          </div>
        </div>
      </div>
    </div>
  );
}
