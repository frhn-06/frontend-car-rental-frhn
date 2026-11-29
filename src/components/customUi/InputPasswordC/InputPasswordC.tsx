import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/i18n/navigation";
import { ILogin, IRegister } from "@/types/auth";
import { cls } from "@/utils/cls";
import { Eye, EyeOff } from "lucide-react"
import { ControllerRenderProps } from "react-hook-form";

type Props = Omit<
  ControllerRenderProps<IRegister | ILogin>,
  "value"
> & {
  label: string;
  id: string;
  placeholder?: string;
  typeInput?: "password" | "text";
  required?: boolean;

  isHiddenControl?: boolean;
  isHidden?: boolean;
  onSetHidden?: () => void;

  isForgetPassword?: boolean;
  textForgetPassword?: string;

  isInvalid?: boolean;
  errorMessage?: string;

  value: string | undefined
}

const InputPasswordC = (props: Props) => {
  const {
    label,
    id,
    placeholder,
    typeInput = "password",
    required = false,

    isHiddenControl = false,
    isHidden,
    onSetHidden,

    isForgetPassword,
    textForgetPassword="Forget your password?",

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
      <div className="flex items-center">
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
        {isForgetPassword && (
          <Link
            href="/forget-password"
            className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
          >
            {textForgetPassword}
          </Link>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <div className="relative">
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
          {isHiddenControl && (
            <div 
              className="aspect-square absolute top-0 bottom-0 right-0 rounded-lg flex items-center justify-center px-2 py-1 cursor-pointer"
              onClick={onSetHidden}
            >
              {isHidden ? (
                <EyeOff className="w-full h-full" />
              ) : (
                <Eye className="w-full h-full" />
              )}     
            </div>
          )}
        </div>

        {isInvalid && errorMessage && (
          <p className="text-red-500 mx-2 ">
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  )
}


export default InputPasswordC;