import { Label } from "@/components/ui/label";
import { Folder } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { ControllerRenderProps } from "react-hook-form";
import { IUnitValidation } from "@/components/views/Admin/Unit/CreateUnit/validation";
import { cls } from "@/utils/cls";

type Props =  Omit<
  ControllerRenderProps<IUnitValidation, "image">,
  "value"
> & {
  label: string;
  id: string;
  required?: boolean;
  action?: {
    set: string;
    change: string;
  };
  isInvalid?: boolean;
  errorMessage?: string;
  className?: string;
}

const InputImageC = (props: Props) => {
  const {
    label,
    id,
    required,
    action = {
      set:"File",
      change: "Change"
    },
    isInvalid = false,
    errorMessage,
    onChange,
    className
  } = props;

  const [preview, setPreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if(file) {
      setPreview(URL.createObjectURL(file));
      onChange(file)
    }
  };

  return (
    <div className="grid gap-2">
      <div className="flex gap-1">
        <Label>
          {label}
        </Label>
        {required && (
          <span className="text-red-500">
            *
          </span>
        )}
      </div>

      <label htmlFor={id} className="p-2 rounded-xl border border-gray-250 flex gap-2 items-center text-foreground/70 w-fit">
        <Folder className="w-4 h-4" /> 
        <span>
          {!preview ? action.set : action.change}
        </span>
      </label>

      <input 
        id={id} 
        type="file" 
        className="hidden"
        accept="image/*"
        onChange={handleImageChange} 
      />

      
      <div className={cls("w-40 min-h-20 border-2 border-dashed p-2 rounded-lg flex items-center justify-center", className)}>
        {preview ? (
          <Image src={preview} alt="image preview input" height={200} width={200} className="w-full rounded-sm" />
        ) : (
          <p className="text-muted-foreground italic">
            No image
          </p>
        )}
      </div>
    
      {isInvalid && errorMessage && (
          <p className="text-red-500 mx-2">
            {errorMessage}
          </p>
        )}
    </div>
  )
}

export default InputImageC;