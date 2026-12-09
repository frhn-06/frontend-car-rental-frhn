import { Label } from "@/components/ui/label";
import { Folder, Trash } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { ControllerRenderProps } from "react-hook-form";
import { IUnitValidation } from "@/components/views/Admin/Unit/CreateUnit/validation";

type Props =  Omit<
  ControllerRenderProps<IUnitValidation, "images">,
  "value"
> & {
  label: string;
  id: string;
  required?: boolean;
  action?: {
      set: string,
      change: string;
    },
  isInvalid?: boolean;
  errorMessage?: string
}

const InputImagesC = (props: Props) => {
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
    onChange
  } = props;

  const [previews, setPreviews] = useState<string[] | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    

    const newPreviews : string[] = [];
    if (files && files.length > 0) {
      files.forEach((file) => (
        newPreviews.push(URL.createObjectURL(file))
      ))
      setPreviews(newPreviews);
      onChange(files)
    }
  };


  const handleImagesClear = () => {
    setPreviews(null);
    onChange([])
  }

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

      <div className="flex items-center gap-4">
        <label htmlFor={id} className="p-2 rounded-xl border border-gray-250 flex gap-2 items-center text-foreground/70 w-fit">
          <Folder className="w-4 h-4" /> 
          <span>
            {!previews ? action.set : action.change}
          </span>
        </label>

        {previews && previews.length > 0 && (
          <div
            onClick={handleImagesClear} 
            className="p-2 rounded-full hover:bg-gray-100 transition w-9 h-9 active:scale-[.8]"
          >
            <Trash className="w-full h-full" />
          </div>
        )}
      </div>

      <input 
        id={id} 
        type="file" 
        className="hidden"
        accept="image/*"
        onChange={handleImageChange} 
        multiple
      />

      <div className="p-2 rounded-lg border-2 border-dashed min-h-24 flex items-center justify-center">
        {previews ? ( 
          <div className="grid grid-cols-2 gap-2">
            {previews.map((preview, i) => (
              <div key={i}>
                <Image src={preview} alt="image preview input" height={200} width={200} className="w-full rounded-sm" />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground italic">
            No images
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

export default InputImagesC;