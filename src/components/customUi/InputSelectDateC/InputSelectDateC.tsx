import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldLabel } from "@/components/ui/field";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { IAvailableCheckingDTO } from "@/components/views/DetailPage/DetailUnit/OrderInput/validation";
import { IOrderPayload } from "@/types/order";
import { cls } from "@/utils/cls";
import { convertFormatDate } from "@/utils/convert";
import { ChevronDownIcon } from "lucide-react";
import { SetStateAction } from "react";
import { ControllerRenderProps } from "react-hook-form";

type Props = Omit<ControllerRenderProps<IOrderPayload | IAvailableCheckingDTO>, "value" | "onChange"> & {
  label: string;

  open: boolean;
  setOpen: React.Dispatch<SetStateAction<boolean>>

  value: Date;
  onChange: (value: Date) => void;
  onBlur: () => void

  isError: boolean;
  errorMessage: string;
}
const InputSelectDateC = (props: Props) => {
  const {
    label,

    open,
    setOpen,

    value,
    onChange,
    onBlur,

    isError,
    errorMessage
  } = props;

  return (
    <div>
      <Field>
        <FieldLabel htmlFor="date-picker-optional">
          {label}
        </FieldLabel>
        <Popover 
          open={open} 
          onOpenChange={(open) => {
            if(!open) onBlur();
            setOpen(open)
          }}
        >
          <PopoverTrigger 
            className={cls("w-full bg-white", isError && "border-2 border-red-500")}
            render={
              <Button 
                variant="outline" 
                id="date-picker-optional" 
                className="w-32 justify-between font-normal"
              >
                <span className={cls(!value && "text-gray-400")}>
                  {value ? convertFormatDate(value): "dd/mm/yyyy"}
                </span>
                <ChevronDownIcon data-icon="inline-end" />
              </Button>} 
            />
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={value}
              captionLayout="dropdown"
              defaultMonth={value}
              onSelect={(date) => {
                onChange(date as Date)
                setOpen(false)
              }}
            />          
          </PopoverContent>
        </Popover>
      </Field>
      {isError && (
        <p className="text-red-500 text-sm mt-2">
          {errorMessage}
        </p>
      )}
    </div>
  )
}

export default InputSelectDateC