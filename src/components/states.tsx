import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { CircleAlert, Loader2, RotateCcw, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

export function PageShell({ children }: { children: ReactNode }) {
  return <main className="mx-auto w-full max-w-6xl px-5 py-10 md:py-16">{children}</main>;
}

export function PageHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-10">
      <h1 className="text-3xl font-semibold md:text-4xl">{title}</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">{description}</p>
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  message,
  children,
}: {
  icon: LucideIcon;
  message: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <Icon className="size-10 text-primary" aria-hidden="true" />
      <p className="max-w-sm text-muted-foreground">{message}</p>
      {children}
    </div>
  );
}

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();

  return (
    <PageShell>
      <div
        role="alert"
        className="flex flex-col items-center gap-4 rounded-2xl border bg-card px-6 py-16 text-center shadow-soft"
      >
        <CircleAlert className="size-10 text-destructive" aria-hidden="true" />
        <h1 className="text-2xl font-semibold">We couldn't load this page</h1>
        <p className="max-w-sm text-muted-foreground">Check your connection and try again.</p>
        <Button
          className="rounded-full"
          onClick={() => {
            reset();
            void router.invalidate();
          }}
        >
          <RotateCcw /> Retry
        </Button>
      </div>
    </PageShell>
  );
}

export function PageSpinner() {
  return (
    <div className="flex justify-center py-32" role="status">
      <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
