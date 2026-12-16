import { cls } from "@/utils/cls"
import { SetStateAction } from "react"

type Props = {
  onOpen: React.Dispatch<SetStateAction<boolean>>;
  isScroll: boolean;
}

const NavbarToggleC = (props:Props) => {
  const {
    onOpen,
    isScroll
  } = props

  return (
    <div 
      className="flex md:hidden flex-col justify-between w-7 h-5" 
      onClick={() => onOpen(true)}
    >
      <div 
        style={{height: 3}} 
        className={cls({
              "bg-foreground": isScroll,
              "bg-primary": !isScroll
            })
          } 
        />
      <div 
        style={{height: 3}} 
        className={cls({
              "bg-foreground": isScroll,
              "bg-primary": !isScroll
            })
          } 
        />
      <div 
        style={{height: 3}} 
        className={cls({
              "bg-foreground": isScroll,
              "bg-primary": !isScroll
            })
          } 
        />
    </div>
  )
}

export default NavbarToggleC