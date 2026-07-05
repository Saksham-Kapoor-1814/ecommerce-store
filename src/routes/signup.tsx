import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import hero from "@/assets/cat-women.jpg";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create account — ARO Atelier" }] }),
  component: SignupPage,
});

const schema = z
  .object({
    name: z.string().min(2, "Enter your name"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "At least 8 characters"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { path: ["confirm"], message: "Passwords do not match" });
type FormData = z.infer<typeof schema>;

function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await signup(data.name, data.email, data.password);
    toast.success("Welcome to ARO");
    navigate({ to: "/profile" });
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] grid md:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-16 order-2 md:order-1">
        <div className="w-full max-w-sm">
          <div className="eyebrow text-muted-foreground">Join us</div>
          <h1 className="mt-2 font-display text-5xl">Create account</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Already have one? <Link to="/login" className="link-underline">Sign in</Link>.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-5">
            {(["name","email","password","confirm"] as const).map((k) => (
              <label key={k} className="block">
                <span className="text-xs text-muted-foreground capitalize">{k === "confirm" ? "Confirm password" : k}</span>
                <input
                  {...register(k)}
                  type={k.includes("password") || k === "confirm" ? "password" : k === "email" ? "email" : "text"}
                  className="mt-1.5 w-full bg-transparent border border-border px-3 py-2.5 text-sm outline-none focus:border-ink"
                />
                {errors[k] && <span className="text-xs text-destructive mt-1 block">{errors[k]?.message}</span>}
              </label>
            ))}
            <button
              disabled={isSubmitting}
              className="w-full bg-ink text-background py-3.5 text-xs uppercase tracking-[0.24em] disabled:opacity-60"
            >
              {isSubmitting ? "Creating…" : "Create account"}
            </button>
          </form>
        </div>
      </div>
      <div className="hidden md:block relative order-1 md:order-2">
        <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </div>
  );
}
