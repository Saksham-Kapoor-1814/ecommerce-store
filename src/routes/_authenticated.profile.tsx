import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Package, Settings, User as UserIcon, Heart } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({ meta: [{ title: "Profile — ARO Atelier" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  const handleLogout = () => {
    logout();
    toast.success("Signed out");
    navigate({ to: "/" });
  };

  return (
    <div className="container-x py-14">
      <div className="eyebrow text-muted-foreground">Your account</div>
      <h1 className="mt-2 font-display text-5xl">Hello, {user.name}</h1>

      <div className="mt-10 grid md:grid-cols-[240px_1fr] gap-10">
        <aside className="space-y-1">
          {[
            { label: "Profile", icon: UserIcon, active: true },
            { label: "Orders", icon: Package },
            { label: "Wishlist", icon: Heart, to: "/wishlist" as const },
            { label: "Settings", icon: Settings },
          ].map((i) => (
            <Link
              key={i.label}
              to={i.to ?? "/profile"}
              className={`flex items-center gap-3 px-3 py-2.5 text-sm ${i.active ? "bg-sand" : "hover:bg-sand/60"}`}
            >
              <i.icon className="h-4 w-4" /> {i.label}
            </Link>
          ))}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-destructive hover:bg-sand/60"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </aside>

        <div className="space-y-8">
          <section className="border border-border p-8">
            <h2 className="eyebrow text-muted-foreground">Personal information</h2>
            <dl className="mt-4 grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Name</dt>
                <dd className="mt-1">{user.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Email</dt>
                <dd className="mt-1">{user.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Role</dt>
                <dd className="mt-1 capitalize">{user.role}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Member since</dt>
                <dd className="mt-1">{new Date().toLocaleDateString()}</dd>
              </div>
            </dl>
          </section>

          <section className="border border-border p-8">
            <h2 className="eyebrow text-muted-foreground">Recent orders</h2>
            <p className="mt-4 text-sm text-muted-foreground">No orders yet — your future purchases will appear here.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
