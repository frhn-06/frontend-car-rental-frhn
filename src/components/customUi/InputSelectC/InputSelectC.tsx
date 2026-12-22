"use client"
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cls } from "@/utils/cls";
import { ReactNode } from "react";
import { ControllerRenderProps } from "react-hook-form";
import { IUnit } from "@/types/unit";
import { IBookingPayload } from "@/types/booking";

type Props = Omit<
  ControllerRenderProps<IUnit | IBookingPayload>,
  "value" | "onChange"
> & {
  items: { label: ReactNode; value: string }[];
  labelSelect: string;

  label: string;
  id: string;
  required?: boolean;
  placeholder?: string;

  isInvalid?: boolean;
  errorMessage?: string;

  className?: string;

  value: string;
  onChange: (value: string | null) => void;
};

const InputSelectC = (props: Props) => {
  const {
    items,
    labelSelect,
    label,
    id,
    required = false,
    placeholder,

    isInvalid = false,
    errorMessage,

    className,

    value,
    onChange,
    onBlur,
  } = props;

  return (
    <div className="grid gap-2">
      <div className="flex gap-1">
        <Label htmlFor={id}>
          {label}
        </Label>

        {required && (
          <span className="text-red-500">*</span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Select
          items={items}
          value={value ?? ""}
          onValueChange={onChange}
          onOpenChange={(open) => {
            if (!open) onBlur();
          }}
        >
          <SelectTrigger
            id={id}
            className={cls("w-full max-w-48", className)}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>
                {labelSelect}
              </SelectLabel>

              {items.map((item) => (
                <SelectItem
                  key={item.value}
                  value={item.value}
                >
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        {isInvalid && errorMessage && (
          <p className="mx-2 text-red-500">
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default InputSelectC;
