import { IUser } from "@/types/user";
import Footer from "./Footer";
import Navbar from "./Navbar";

type Props = {
  children: React.ReactNode;
  locale: "id" | "en"
  user: IUser | null
}

const LandingPageShell = (props: Props) => {
  const {
    children,
    locale,
    user
  } = props;

  return(
    <div className="min-h-250 w-full relative">
      <Navbar 
        locale={locale} 
        user={user}
      />

      {children}

      <Footer />
    </div>
  )  
}

export default LandingPageShell;