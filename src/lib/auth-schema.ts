import { z } from "zod";

const email = z
  .string()
  .trim()
  .min(1, "Email is required")
  .max(255, "Email is too long")
  .pipe(z.email("Enter a valid email address"));

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(1, "Full name is required")
      .max(100, "Full name must be 100 characters or fewer"),
    email,
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(72, "Password must be 72 characters or fewer"),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;

export const EMAIL_IN_USE = "That email is already in use. Try logging in instead.";

export function authErrorMessage(error: { code?: string | undefined; message: string }): string {
  switch (error.code) {
    case "invalid_credentials":
      return "Wrong email or password.";
    case "email_not_confirmed":
      return "Please confirm your email first. Check your inbox for the link.";
    case "user_already_exists":
    case "email_exists":
      return EMAIL_IN_USE;
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Too many attempts right now. Please wait a while and try again.";
    default:
      return error.message || "Something went wrong. Please try again.";
  }
}
