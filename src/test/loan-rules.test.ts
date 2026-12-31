import { describe, expect, it } from "vitest";

import { defaultLoanValues, loanSchema } from "@/lib/loan-schema";

const loan = { user_id: "member", book_id: "book", borrowed_at: "2026-03-10" };

describe("Borrowing rules", () => {
  it("requires the due date to be after the borrow date", () => {
    expect(loanSchema.safeParse({ ...loan, due_date: "2026-03-09" }).success).toBe(false);
    expect(loanSchema.safeParse({ ...loan, due_date: "2026-03-10" }).success).toBe(false);
    expect(loanSchema.safeParse({ ...loan, due_date: "2026-03-11" }).success).toBe(true);
  });

  it("defaults to the current member, today, and a due date 14 days later", () => {
    expect(defaultLoanValues("me", new Date(2026, 11, 25))).toEqual({
      user_id: "me",
      book_id: "",
      borrowed_at: "2026-12-25",
      due_date: "2027-01-08",
    });
  });
});
