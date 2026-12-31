import { zodResolver } from "@hookform/resolvers/zod";
import { BookOpen, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

import { DateField } from "@/components/date-field";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateLoan } from "@/hooks/use-create-loan";
import { defaultLoanValues, loanSchema, type LoanValues } from "@/lib/loan-schema";

type Option = { value: string; label: string };

export function LoanForm({
  members,
  books,
  currentUserId,
}: {
  members: { id: string; full_name: string; email: string }[];
  books: { id: string; title: string; author: string }[];
  currentUserId: string;
}) {
  const createLoan = useCreateLoan();
  const form = useForm<LoanValues>({
    resolver: zodResolver(loanSchema),
    defaultValues: defaultLoanValues(currentUserId),
  });

  const onSubmit = async (values: LoanValues) => {
    try {
      await createLoan.mutateAsync(values);
      form.reset(defaultLoanValues(currentUserId));
    } catch {
      // The hook shows the error; keep what was typed so it can be sent again.
    }
  };

  const memberOptions = members.map((member) => ({
    value: member.id,
    label: member.full_name || member.email,
  }));
  const bookOptions = books.map((book) => ({
    value: book.id,
    label: `${book.title} — ${book.author}`,
  }));

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        <SelectRow
          control={form.control}
          name="user_id"
          label="Member"
          placeholder="Choose a member"
          options={memberOptions}
        />
        <SelectRow
          control={form.control}
          name="book_id"
          label="Book"
          placeholder="Choose a book"
          options={bookOptions}
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {(
            [
              ["borrowed_at", "Borrow date"],
              ["due_date", "Due date"],
            ] as const
          ).map(([name, label]) => (
            <FormField
              key={name}
              control={form.control}
              name={name}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{label}</FormLabel>
                  <FormControl>
                    <DateField ref={field.ref} value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </div>
        <Button
          type="submit"
          size="lg"
          className="h-11 w-full rounded-full"
          disabled={createLoan.isPending}
        >
          {createLoan.isPending ? <Loader2 className="animate-spin" /> : <BookOpen />}
          {createLoan.isPending ? "Saving…" : "Borrow book"}
        </Button>
      </form>
    </Form>
  );
}

function SelectRow({
  control,
  name,
  label,
  placeholder,
  options,
}: {
  control: ReturnType<typeof useForm<LoanValues>>["control"];
  name: "user_id" | "book_id";
  label: string;
  placeholder: string;
  options: Option[];
}) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          {/* Radix reports "" while its hidden native select syncs; ignore that. */}
          <Select value={field.value} onValueChange={(value) => value && field.onChange(value)}>
            <FormControl>
              <SelectTrigger ref={field.ref} className="h-11 rounded-lg bg-card">
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
