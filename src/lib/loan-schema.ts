import { z } from "zod";
import { addDaysToIso, toIsoDate } from "./dates";

export const LOAN_PERIOD_DAYS = 14;

const isoDate = (message: string) => z.string().regex(/^\d{4}-\d{2}-\d{2}$/, message);

export const loanSchema = z
  .object({
    user_id: z.string().min(1, "Choose a member"),
    book_id: z.string().min(1, "Choose a book"),
    borrowed_at: isoDate("Choose a borrow date"),
    due_date: isoDate("Choose a due date"),
  })
  .refine((loan) => loan.due_date > loan.borrowed_at, {
    path: ["due_date"],
    message: "Due date must be after the borrow date",
    // Check the dates even while the member or book is still missing.
    when: () => true,
  });

export type LoanValues = z.infer<typeof loanSchema>;

export function defaultLoanValues(userId: string, now: Date = new Date()): LoanValues {
  const today = toIsoDate(now);
  return {
    user_id: userId,
    book_id: "",
    borrowed_at: today,
    due_date: addDaysToIso(today, LOAN_PERIOD_DAYS),
  };
}
