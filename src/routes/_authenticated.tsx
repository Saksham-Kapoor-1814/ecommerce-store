import { createFileRoute, Link, Outlet, redirect } from "@tanstack/react-router";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";

// Simple client-side guard. beforeLoad can't see localStorage at SSR;
// we do the check in-component so the shell can hydrate first.
export const Route = createFileRoute("/_authenticated")({
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const { isAuthenticated } = useAuth();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // wait a tick so AuthProvider hydrates from localStorage
    const t = setTimeout(() => setReady(true), 0);
    return () => clearTimeout(t);
  }, []);

  if (!ready) return null;
  if (!isAuthenticated) {
    return (
      <div className="container-x py-32 text-center">
        <div className="eyebrow text-muted-foreground">Members only</div>
        <h1 className="mt-3 font-display text-4xl">Please sign in to continue</h1>
        <Link to="/login" className="mt-6 inline-flex bg-ink text-background px-7 py-4 text-xs uppercase tracking-[0.24em]">
          Sign in
        </Link>
      </div>
    );
  }
  return <Outlet />;
}
