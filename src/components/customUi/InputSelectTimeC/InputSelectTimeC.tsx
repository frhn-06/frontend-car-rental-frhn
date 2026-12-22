
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { IAvailableChecking, IBookingPayload } from "@/types/booking";
import { cls } from "@/utils/cls";
import { ControllerRenderProps } from "react-hook-form";

type Props = Omit<ControllerRenderProps<IBookingPayload | IAvailableChecking>, "value" | "onChange"> & {
  label: string;

  value: string;
  onChange: (value: string) => void;

  isError: boolean;
  errorMessage: string;
}
const InputSelectTimeC = (props: Props) => {
  const {
    label,

    value,
    onChange,

    isError,
    errorMessage
  } = props;

  return (
    <div>
      <Field>
        <FieldLabel htmlFor="time-picker-optional">
          {label}
        </FieldLabel>
        <Input
          type="time"
          id="time-picker-optional"
          step="1800"
          className={cls("w-full bg-white text-sm", {
            "border-2 border-red-500" : isError,
            "text-gray-400" : !value
          })}
          defaultValue={value ?? "00:00"}
          onChange={(e) => onChange(e.target.value)}
        />
      </Field>
      {isError && (
        <p className="mt-1 text-sm text-red-500">
          {errorMessage}
        </p>
      )}
    </div>
  )
}

export default InputSelectTimeC