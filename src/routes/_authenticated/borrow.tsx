import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { BookX } from "lucide-react";

import { LoanForm } from "@/components/loan-form";
import { EmptyState, PageHeading, PageShell, RouteError } from "@/components/states";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { booksQuery, membersQuery } from "@/lib/library";

export const Route = createFileRoute("/_authenticated/borrow")({
  head: () => ({
    meta: [
      { title: "Borrow a Book — LibraryHub" },
      { name: "description", content: "Record a new book loan for a library member." },
      { property: "og:title", content: "Borrow a Book — LibraryHub" },
      { property: "og:description", content: "Record a new book loan for a library member." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(membersQuery),
      context.queryClient.ensureQueryData(booksQuery),
    ]),
  pendingMs: 150,
  pendingComponent: BorrowSkeleton,
  errorComponent: RouteError,
  component: BorrowPage,
});

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell>
      <div className="mx-auto max-w-2xl">
        <PageHeading title="Borrow a Book" description="Record who is taking which book home." />
        {children}
      </div>
    </PageShell>
  );
}

function BorrowSkeleton() {
  return (
    <Layout>
      <div role="status" aria-label="Loading" className="space-y-6">
        {[0, 1, 2, 3].map((row) => (
          <Skeleton key={row} className="h-16 w-full rounded-xl" />
        ))}
      </div>
    </Layout>
  );
}

function BorrowPage() {
  const { user } = Route.useRouteContext();
  const { data: members } = useSuspenseQuery(membersQuery);
  const { data: books } = useSuspenseQuery(booksQuery);

  return (
    <Layout>
      {books.length === 0 || members.length === 0 ? (
        <EmptyState
          icon={BookX}
          message={
            books.length === 0
              ? "There are no books on the shelves yet."
              : "There are no registered members yet."
          }
        />
      ) : (
        <Card className="rounded-2xl shadow-soft">
          <CardContent className="p-6 sm:p-8">
            <LoanForm members={members} books={books} currentUserId={user.id} />
          </CardContent>
        </Card>
      )}
    </Layout>
  );
}
