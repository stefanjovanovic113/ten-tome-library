import { queryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";
import type { LoanValues } from "./loan-schema";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const membersQuery = queryOptions({
  queryKey: ["members"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name, email, loans(count)")
      .order("full_name");
    if (error) throw error;
    return data.map(({ loans, ...member }) => ({ ...member, loanCount: loans[0]?.count ?? 0 }));
  },
});

export const booksQuery = queryOptions({
  queryKey: ["books"],
  queryFn: async () => {
    const { data, error } = await supabase.from("books").select("id, title, author").order("title");
    if (error) throw error;
    return data;
  },
});

export const memberQuery = (id: string) =>
  queryOptions({
    queryKey: ["members", id],
    queryFn: async () => {
      if (!UUID.test(id)) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, email, loans(id, borrowed_at, due_date, books(title, author))")
        .eq("id", id)
        .order("borrowed_at", { referencedTable: "loans", ascending: false })
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export async function createLoan(loan: LoanValues) {
  const { error } = await supabase.from("loans").insert(loan);
  if (error) throw error;
}
