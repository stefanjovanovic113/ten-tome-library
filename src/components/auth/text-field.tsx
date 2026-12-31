import type { ComponentProps } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  type,
  autoComplete,
}: {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  type: ComponentProps<"input">["type"];
  autoComplete: string;
}) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input
              {...field}
              type={type}
              autoComplete={autoComplete}
              className="h-11 rounded-lg bg-card"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
