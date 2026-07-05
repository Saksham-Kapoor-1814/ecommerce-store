import { Link } from "@tanstack/react-router";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { navCategories } from "@/data/categories";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { count } = useCart();
  const { ids } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border"
          : "bg-transparent",
      )}
    >
      <div className="border-b border-border/50 bg-ink text-background text-[11px]">
        <div className="container-x flex h-8 items-center justify-center tracking-[0.2em] uppercase">
          Complimentary shipping on orders over ₹150
        </div>
      </div>
      <div className="container-x flex h-16 md:h-20 items-center justify-between gap-6">
        <button
          className="md:hidden -ml-2 p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link to="/" className="font-display text-2xl md:text-[1.65rem] tracking-tight">
          ARO<span className="text-clay">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navCategories.map((c) => (
            <Link
              key={c.slug}
              to="/shop"
              search={{ category: c.slug } as never}
              className="link-underline uppercase tracking-[0.14em] text-[12px] font-medium"
            >
              {c.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          <Link to="/shop" className="p-2 hover:text-clay transition" aria-label="Search">
            <Search className="h-[18px] w-[18px]" />
          </Link>
          <button onClick={toggle} className="p-2 hover:text-clay transition" aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>
          <Link to={isAuthenticated ? "/profile" : "/login"} className="p-2 hover:text-clay transition" aria-label="Account">
            <User className="h-[18px] w-[18px]" />
          </Link>
          <Link to="/wishlist" className="relative p-2 hover:text-clay transition" aria-label="Wishlist">
            <Heart className="h-[18px] w-[18px]" />
            {ids.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-clay text-[10px] font-medium text-background flex items-center justify-center">
                {ids.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative p-2 hover:text-clay transition" aria-label="Cart">
            <ShoppingBag className="h-[18px] w-[18px]" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-ink text-background text-[10px] font-medium flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container-x flex flex-col py-4">
            {navCategories.map((c) => (
              <Link
                key={c.slug}
                to="/shop"
                search={{ category: c.slug } as never}
                onClick={() => setOpen(false)}
                className="py-3 uppercase tracking-[0.14em] text-sm border-b border-border last:border-0"
              >
                {c.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
