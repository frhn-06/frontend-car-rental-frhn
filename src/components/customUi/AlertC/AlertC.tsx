import { cls } from "@/utils/cls";

type Props = {
  icon?: React.ReactNode | undefined,
  text: string;
  type?: "error" | "warning" | "success" | "primary"
  className?: string
  title?: string
  size?: "small" | "big"
}

const AlertC = (props: Props) => {
  const {
    icon,
    text,
    type,
    className,
    title,
    size = "big"
  } = props;


  return(
    <div 
      className={cls("rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-800",{
        "border-red-200 bg-red-50 text-red-800" : type === "error",
        "border-yellow-200 bg-yellow-50 text-yellow-800" : type === "warning",
        "border-green-200 bg-green-50 text-green-800" : type === "success",
        "border-blue-200 bg-blue-50 text-blue-800" : type === "primary",
        "p-4" : size === "big",
        "px-1 py-0.6" : size === "small"
      }, className)}
    >
      <div className="flex gap-2">
        {icon && icon}
        <p>
          {text}
        </p>
      </div>
    </div>

  
  )
}

export default AlertC