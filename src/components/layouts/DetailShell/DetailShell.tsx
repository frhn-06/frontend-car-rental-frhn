import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";

type Props = {
  children: React.ReactNode
}
const DetailShell = (props: Props) => {
  const {
    children
  } = props;

  return (
    <div className="min-h-100 w-full relative">
      <div className="w-full max-w-6xl mx-auto absolute top-0 left-1/2 -translate-x-1/2 z-10">
        <div className="w-full p-2">
          <Link href={"/unit#unit-list"} className="block p-2 rounded-full bg-primary text-white w-fit shadow">
            <ArrowLeft />
          </Link>
        </div>
      </div>


      {children}
    </div>
  )
}

export default DetailShell