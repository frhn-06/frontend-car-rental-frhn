import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ILogin, IRegister } from "@/types/auth";
import { cls } from "@/utils/cls";
import { ControllerRenderProps } from "react-hook-form";

type Props = Omit<
  ControllerRenderProps<IRegister | ILogin>,
  "value"
> & {
  label: string;
  id: string;
  placeholder: string;
  typeInput?: "text" | "number" | "email" | "tel"
  required?: boolean;
  
  isInvalid?: boolean;
  errorMessage?: string;

  value: string | undefined;
}

const InputC = (props: Props) => {
  const {
    label,
    id,
    placeholder,
    typeInput = "text",
    required = false,

    isInvalid = false,
    errorMessage,

    name,
    value,
    onChange,
    onBlur,
    ref
  } = props;

  return (
    <div className="grid gap-2">
      <div className="flex gap-1">
        <Label htmlFor={id}>
          {label}
        </Label>
        {required && (
          <span className="text-red-500">
            *
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <Input
          id={id}
          type={typeInput}
          placeholder={placeholder}
          className={cls(isInvalid && "ring-1 ring-red-500 focus-visible:ring-1 focus-visible:ring-red-500")}

          name={name}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          ref={ref}
        />
        {isInvalid && errorMessage && (
          <p className="text-red-500 mx-2">
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  )
}

export default InputC