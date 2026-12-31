import { CalendarDays } from "lucide-react";
import { forwardRef, useState, type ComponentPropsWithoutRef } from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { formatDate, fromIsoDate, toIsoDate } from "@/lib/dates";

type DateFieldProps = Omit<ComponentPropsWithoutRef<typeof Button>, "value" | "onChange"> & {
  value: string;
  onChange: (value: string) => void;
};

export const DateField = forwardRef<HTMLButtonElement, DateFieldProps>(
  ({ value, onChange, ...props }, ref) => {
    const [open, setOpen] = useState(false);
    const selected = fromIsoDate(value);

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            type="button"
            variant="outline"
            className="h-11 w-full justify-between rounded-lg bg-card font-normal"
            {...props}
          >
            {value ? formatDate(value) : "Pick a date"}
            <CalendarDays className="text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            required
            autoFocus
            selected={selected}
            {...(selected ? { defaultMonth: selected } : {})}
            onSelect={(date) => {
              onChange(toIsoDate(date));
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    );
  },
);
DateField.displayName = "DateField";
