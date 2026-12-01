"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";

import { FIELD_CLASS } from "@/components/shared/field-label";
import { cn } from "@/lib/utils";

type SelectOption = { value: string; label: string };

export function Select({
  id,
  name,
  value,
  onValueChange,
  options,
  disabled,
  required,
  className,
  ...ariaProps
}: {
  id: string;
  name?: string;
  value: string;
  onValueChange: (value: string) => void;
  options: readonly SelectOption[];
  disabled?: boolean;
  required?: boolean;
  className?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}) {
  return (
    <SelectPrimitive.Root
      name={name}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next);
      }}
      items={options}
      disabled={disabled}
      required={required}
    >
      <SelectPrimitive.Trigger
        id={id}
        className={cn(FIELD_CLASS, "flex items-center justify-between gap-2 text-left", className)}
        {...ariaProps}
      >
        <SelectPrimitive.Value className="min-w-0 truncate" />
        <SelectPrimitive.Icon>
          <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
          align="start"
          sideOffset={6}
          alignItemWithTrigger={false}
          className="z-50 max-w-[calc(100vw-2rem)]"
        >
          <SelectPrimitive.Popup className="max-h-[min(20rem,var(--available-height))] w-[var(--anchor-width)] min-w-40 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-md border border-line bg-white p-1 shadow-md outline-none">
            <SelectPrimitive.List>
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  className="flex min-h-10 cursor-default items-center justify-between gap-3 rounded-md px-3 py-2 text-sm text-ink outline-none data-highlighted:bg-page"
                >
                  <SelectPrimitive.ItemText className="min-w-0 break-words">
                    {option.label}
                  </SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator>
                    <Check aria-hidden="true" className="size-4 shrink-0 text-primary" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
