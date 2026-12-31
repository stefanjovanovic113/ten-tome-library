import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

import { LoginForm } from "@/components/auth/login-form";
import { RegisterForm } from "@/components/auth/register-form";
import { PageShell } from "@/components/states";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Log in or register — LibraryHub" },
      { name: "description", content: "Log in to LibraryHub or create a member account." },
      { property: "og:title", content: "Log in or register — LibraryHub" },
      { property: "og:description", content: "Log in to LibraryHub or create a member account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Signed-in members (including those arriving from the confirmation email) go Home.
  useEffect(() => {
    if (user) void navigate({ to: "/", replace: true });
  }, [user, navigate]);

  return (
    <PageShell>
      <div className="mx-auto max-w-md">
        <h1 className="text-center text-3xl font-semibold md:text-4xl">Your library card</h1>
        <p className="mt-3 text-center text-muted-foreground">
          Log in, or register to become a member.
        </p>
        <Card className="mt-8 rounded-2xl shadow-soft">
          <CardContent className="p-6 sm:p-8">
            <Tabs defaultValue="login">
              <TabsList className="mb-4 grid h-11 w-full grid-cols-2 rounded-full">
                <TabsTrigger value="login" className="h-9 rounded-full">
                  Login
                </TabsTrigger>
                <TabsTrigger value="register" className="h-9 rounded-full">
                  Register
                </TabsTrigger>
              </TabsList>
              <TabsContent value="login">
                <LoginForm />
              </TabsContent>
              <TabsContent value="register">
                <RegisterForm />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
