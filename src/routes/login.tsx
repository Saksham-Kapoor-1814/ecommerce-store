import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — ARO Atelier" }] }),
  component: LoginPage,
});

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "At least 6 characters"),
  remember: z.boolean().optional(),
});
type FormData = z.infer<typeof schema>;

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { remember: true },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await login(data.email, data.password, data.remember);
      toast.success("Welcome back");
      navigate({ to: "/profile" });
    } catch {
      toast.error("Could not sign in");
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] grid md:grid-cols-2">
      <div className="hidden md:block relative">
        <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="eyebrow text-muted-foreground">Members</div>
          <h1 className="mt-2 font-display text-5xl">Sign in</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            New here? <Link to="/signup" className="link-underline">Create an account</Link>.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-5">
            <label className="block">
              <span className="text-xs text-muted-foreground">Email</span>
              <input {...register("email")} type="email" className="mt-1.5 w-full bg-transparent border border-border px-3 py-2.5 text-sm outline-none focus:border-ink" />
              {errors.email && <span className="text-xs text-destructive mt-1 block">{errors.email.message}</span>}
            </label>
            <label className="block">
              <span className="text-xs text-muted-foreground">Password</span>
              <input {...register("password")} type="password" className="mt-1.5 w-full bg-transparent border border-border px-3 py-2.5 text-sm outline-none focus:border-ink" />
              {errors.password && <span className="text-xs text-destructive mt-1 block">{errors.password.message}</span>}
            </label>
            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" {...register("remember")} className="accent-[color:var(--ink)]" /> Remember me
              </label>
              <Link to="/forgot-password" className="link-underline text-muted-foreground">Forgot password?</Link>
            </div>
            <button
              disabled={isSubmitting}
              className="w-full bg-ink text-background py-3.5 text-xs uppercase tracking-[0.24em] disabled:opacity-60"
            >
              {isSubmitting ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-[11px] text-muted-foreground">
            Tip: any credentials work in this demo. Use <code>admin@aro.co</code> for admin role.
          </p>
        </div>
      </div>
    </div>
  );
}
