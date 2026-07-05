import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — ARO Atelier" }] }),
  component: ForgotPage,
});

function ForgotPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="container-x py-24 max-w-md">
      <div className="eyebrow text-muted-foreground">Account</div>
      <h1 className="mt-2 font-display text-5xl">Reset password</h1>
      {sent ? (
        <p className="mt-8 text-sm text-muted-foreground">
          If an account exists for that email, a reset link is on its way.
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            toast.success("Check your inbox");
          }}
          className="mt-10 space-y-5"
        >
          <label className="block">
            <span className="text-xs text-muted-foreground">Email</span>
            <input required type="email" className="mt-1.5 w-full bg-transparent border border-border px-3 py-2.5 text-sm outline-none focus:border-ink" />
          </label>
          <button className="w-full bg-ink text-background py-3.5 text-xs uppercase tracking-[0.24em]">
            Send reset link
          </button>
        </form>
      )}
      <Link to="/login" className="mt-6 inline-block text-xs link-underline text-muted-foreground">Back to sign in</Link>
    </div>
  );
}
