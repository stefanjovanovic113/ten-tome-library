import { createFileRoute, Link } from "@tanstack/react-router";
import { BookMarked, BookOpen, CalendarClock, Users } from "lucide-react";

import readingNook from "@/assets/reading-nook.jpg";
import { PageShell } from "@/components/states";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";

const description = "A simple way for our library members to borrow books and see who has what.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LibraryHub — borrow books and see who has what" },
      { name: "description", content: description },
      { property: "og:title", content: "LibraryHub — borrow books and see who has what" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const features = [
  {
    icon: BookMarked,
    title: "Borrow in a moment",
    text: "Pick a member and a book, and the loan is on record.",
  },
  {
    icon: Users,
    title: "See who's reading",
    text: "Browse every member and the books each one has borrowed.",
  },
  {
    icon: CalendarClock,
    title: "Know the due date",
    text: "Each loan keeps its borrow date and when the book is due back.",
  },
];

function Actions() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <Skeleton className="h-11 w-48 rounded-full" />;

  if (!user) {
    return (
      <Button asChild size="lg" className="h-11 rounded-full">
        <Link to="/auth">Log in / Register</Link>
      </Button>
    );
  }

  return (
    <>
      <Button asChild size="lg" className="h-11 rounded-full">
        <Link to="/borrow">
          <BookOpen /> Borrow a book
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline" className="h-11 rounded-full">
        <Link to="/members">
          <Users /> View members
        </Link>
      </Button>
    </>
  );
}

function Home() {
  return (
    <PageShell>
      <section className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-5xl font-semibold leading-tight text-primary md:text-7xl">
            LibraryHub
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground md:text-xl">{description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Actions />
          </div>
        </div>
        <img
          src={readingNook}
          alt="A green armchair and reading lamp beside tall wooden bookshelves"
          fetchPriority="high"
          className="mx-auto aspect-[4/5] w-full max-w-sm rounded-t-[12rem] rounded-b-3xl object-cover shadow-soft"
        />
      </section>

      <section aria-label="Features" className="mt-20 grid gap-6 md:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title} className="rounded-2xl shadow-soft hover-lift">
            <CardContent className="p-7">
              <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </PageShell>
  );
}
