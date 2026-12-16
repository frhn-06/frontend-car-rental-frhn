import { cls } from "@/utils/cls";
import Link from "next/link"

interface TypeProps {
  locale: "id" | "en";
  type: "scroll" | "static"
}
const LanguageToggleC = (props: TypeProps) => {
  const {
    locale,
    type
  } = props

  return (
    <Link 
      className="flex gap-2 items-center cursor-pointer hover:bg-foreground/10 active:bg-gray-500 p-2 rounded-2xl"
      href={locale === "id" ? "en" : "id"}
    >
      <div className={cls("flex gap-1", locale === "en" && "flex-row-reverse")}>
        <div className="relative">
          <span className="fi fi-gb fis rounded-full" />
          {locale !== "en" && <div className="absolute aspect-square rounded-full w-full top-1/2 -translate-y-1/2 bg-foreground/30" />}
        </div>
        <span className={cls(type === "static" ? "text-foreground" : "text-foreground")}>
          /
        </span>
        <div className="relative">
          <span className="fi fi-id fis rounded-full"></span>
          {locale !== "id" && <div className="absolute aspect-square rounded-full w-full top-1/2 -translate-y-1/2 bg-foreground/30" />}
        </div>
      </div>

      <span className={cls("text-sm", type === "static" ? "text-foreground" : "text-foreground")}>
        {locale.toUpperCase()}
      </span>
    </Link>
  )
}

export default LanguageToggleC;