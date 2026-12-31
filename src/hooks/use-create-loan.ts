import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { createLoan, membersQuery } from "@/lib/library";

export function useCreateLoan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLoan,
    onSuccess: async () => {
      toast.success("Loan saved. Enjoy the read!");
      // Covers the member list and every member's detail page.
      await queryClient.invalidateQueries({ queryKey: membersQuery.queryKey });
    },
    onError: () => {
      toast.error("Could not save the loan. Please try again.");
    },
  });
}
