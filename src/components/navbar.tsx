import { Link } from "@tanstack/react-router";
import { LogIn, LogOut, Menu } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth, useSignOut } from "@/hooks/use-auth";

const links = [
  { to: "/", label: "Home" },
  { to: "/borrow", label: "Borrow a Book" },
  { to: "/members", label: "Members" },
] as const;

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return links.map((link) => (
    <Link
      key={link.to}
      to={link.to}
      activeOptions={{ exact: link.to === "/" }}
      className="rounded-full px-4 py-2 text-sm font-medium transition-colors"
      activeProps={{ className: "bg-primary text-primary-foreground" }}
      inactiveProps={{ className: "text-muted-foreground hover:bg-accent hover:text-foreground" }}
      {...(onNavigate ? { onClick: onNavigate } : {})}
    >
      {link.label}
    </Link>
  ));
}

function Account({ onNavigate }: { onNavigate?: () => void }) {
  const { user, name, isLoading } = useAuth();
  const signOut = useSignOut();

  if (isLoading) return <Skeleton className="h-9 w-24" />;

  if (!user) {
    return (
      <Button asChild className="rounded-full">
        <Link to="/auth" {...(onNavigate ? { onClick: onNavigate } : {})}>
          <LogIn /> Log in
        </Link>
      </Button>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-3 md:flex-row md:items-center">
      <span className="max-w-48 truncate text-sm font-medium" title={name}>
        {name}
      </span>
      <Button
        variant="outline"
        className="rounded-full"
        onClick={() => {
          onNavigate?.();
          void signOut();
        }}
      >
        <LogOut /> Logout
      </Button>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" aria-label="LibraryHub home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          <NavLinks />
        </nav>

        <div className="hidden md:block">
          <Account />
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col gap-8" aria-describedby={undefined}>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Logo />
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              <NavLinks onNavigate={close} />
            </nav>
            <div className="border-t pt-6">
              <Account onNavigate={close} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
