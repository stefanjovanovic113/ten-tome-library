import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Mail, Users } from "lucide-react";

import { MemberAvatar } from "@/components/member-avatar";
import { EmptyState, PageHeading, PageShell, RouteError } from "@/components/states";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { membersQuery } from "@/lib/library";

export const Route = createFileRoute("/_authenticated/members/")({
  head: () => ({
    meta: [
      { title: "Members — LibraryHub" },
      { name: "description", content: "All library members and how many books they borrowed." },
      { property: "og:title", content: "Members — LibraryHub" },
      {
        property: "og:description",
        content: "All library members and how many books they borrowed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(membersQuery),
  pendingMs: 150,
  pendingComponent: MembersSkeleton,
  errorComponent: RouteError,
  component: MembersPage,
});

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell>
      <PageHeading title="Members" description="Everyone with a library card, and what they read." />
      {children}
    </PageShell>
  );
}

const grid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

function MembersSkeleton() {
  return (
    <Layout>
      <div role="status" aria-label="Loading" className={grid}>
        {[0, 1, 2, 3, 4, 5].map((card) => (
          <Skeleton key={card} className="h-44 rounded-2xl" />
        ))}
      </div>
    </Layout>
  );
}

function MembersPage() {
  const { data: members } = useSuspenseQuery(membersQuery);

  return (
    <Layout>
      {members.length === 0 ? (
        <EmptyState icon={Users} message="No members have registered yet." />
      ) : (
        <ul className={grid}>
          {members.map((member) => (
            <li key={member.id} className="min-w-0">
              <Card className="h-full rounded-2xl shadow-soft hover-lift">
                <CardContent className="p-6">
                  <MemberAvatar name={member.full_name || member.email} />
                  <h2 className="mt-4 truncate text-xl font-semibold">
                    <Link
                      to="/members/$id"
                      params={{ id: member.id }}
                      className="underline-offset-4 hover:text-primary hover:underline"
                    >
                      {member.full_name || member.email}
                    </Link>
                  </h2>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    <span className="truncate" title={member.email}>
                      {member.email}
                    </span>
                  </p>
                  <p className="mt-4 flex items-center gap-2 border-t pt-4 text-sm font-medium text-primary">
                    <BookOpen className="size-4 shrink-0" aria-hidden="true" />
                    {member.loanCount} {member.loanCount === 1 ? "book" : "books"} borrowed
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </Layout>
  );
}
