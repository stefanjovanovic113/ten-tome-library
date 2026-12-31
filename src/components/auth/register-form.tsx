import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, MailCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { TextField } from "@/components/auth/text-field";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { supabase } from "@/integrations/supabase/client";
import {
  authErrorMessage,
  EMAIL_IN_USE,
  registerSchema,
  type RegisterValues,
} from "@/lib/auth-schema";

export function RegisterForm() {
  const navigate = useNavigate();
  const [confirmationSentTo, setConfirmationSentTo] = useState<string | null>(null);
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "" },
  });

  const fail = (message: string) => {
    form.setError("root", { message });
    toast.error(message);
  };

  const onSubmit = async ({ fullName, email, password }: RegisterValues) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName }, emailRedirectTo: window.location.origin },
      });
      if (error) return fail(authErrorMessage(error));
      // With email confirmation on, a taken address comes back as a user without identities.
      if (data.user?.identities?.length === 0) return fail(EMAIL_IN_USE);
      if (data.session) {
        toast.success("Welcome to LibraryHub!");
        await navigate({ to: "/" });
      } else {
        toast.success("Check your email to confirm your account.");
        setConfirmationSentTo(email);
      }
    } catch {
      fail("Could not reach the library. Please try again.");
    }
  };

  if (confirmationSentTo) {
    return (
      <div role="status" className="flex flex-col items-center gap-3 py-6 text-center">
        <MailCheck className="size-10 text-primary" aria-hidden="true" />
        <h2 className="text-xl font-semibold">Check your email</h2>
        <p className="break-words text-sm text-muted-foreground">
          We sent a confirmation link to {confirmationSentTo}. Open it, then log in.
        </p>
      </div>
    );
  }

  const { isSubmitting, errors } = form.formState;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
        <TextField
          control={form.control}
          name="fullName"
          label="Full name"
          type="text"
          autoComplete="name"
        />
        <TextField
          control={form.control}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
        />
        <TextField
          control={form.control}
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
        />
        <TextField
          control={form.control}
          name="confirmPassword"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
        />
        {errors.root && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {errors.root.message}
          </p>
        )}
        <Button type="submit" size="lg" className="w-full rounded-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />}
          {isSubmitting ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </Form>
  );
}
