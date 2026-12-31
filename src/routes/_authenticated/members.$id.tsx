import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, UserX } from "lucide-react";

import { MemberAvatar } from "@/components/member-avatar";
import { EmptyState, PageShell, RouteError } from "@/components/states";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/dates";
import { memberQuery } from "@/lib/library";

export const Route = createFileRoute("/_authenticated/members/$id")({
  head: () => ({
    meta: [
      { title: "Member details — LibraryHub" },
      { name: "description", content: "A library member and the books they borrowed." },
      { property: "og:title", content: "Member details — LibraryHub" },
      { property: "og:description", content: "A library member and the books they borrowed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: async ({ context, params }) => {
    const member = await context.queryClient.ensureQueryData(memberQuery(params.id));
    if (!member) throw notFound();
  },
  pendingMs: 150,
  pendingComponent: MemberSkeleton,
  errorComponent: RouteError,
  notFoundComponent: MemberNotFound,
  component: MemberPage,
});

function BackButton() {
  return (
    <Button asChild variant="ghost" className="mb-6 -ml-3 rounded-full">
      <Link to="/members">
        <ArrowLeft /> Back to members
      </Link>
    </Button>
  );
}

function MemberSkeleton() {
  return (
    <PageShell>
      <BackButton />
      <div role="status" aria-label="Loading" className="space-y-8">
        <Skeleton className="h-16 w-72 rounded-xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    </PageShell>
  );
}

function MemberNotFound() {
  return (
    <PageShell>
      <BackButton />
      <EmptyState icon={UserX} message="We couldn't find that member." />
    </PageShell>
  );
}

function MemberPage() {
  const { id } = Route.useParams();
  const { data: member } = useSuspenseQuery(memberQuery(id));

  if (!member) return <MemberNotFound />;

  return (
    <PageShell>
      <BackButton />
      <div className="mb-10 flex items-center gap-4">
        <MemberAvatar name={member.full_name || member.email} />
        <div className="min-w-0">
          <h1 className="break-words text-3xl font-semibold md:text-4xl">
            {member.full_name || member.email}
          </h1>
          <p className="mt-1 break-all text-muted-foreground">{member.email}</p>
        </div>
      </div>

      {member.loans.length === 0 ? (
        <EmptyState icon={BookOpen} message="This member has not borrowed any books yet." />
      ) : (
        <Card className="overflow-hidden rounded-2xl p-2 shadow-soft sm:p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Book title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Borrowed date</TableHead>
                <TableHead>Due date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {member.loans.map((loan) => (
                <TableRow key={loan.id}>
                  <TableCell className="min-w-40 py-4 font-medium">{loan.books.title}</TableCell>
                  <TableCell className="min-w-32">{loan.books.author}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {formatDate(loan.borrowed_at)}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{formatDate(loan.due_date)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </PageShell>
  );
}
