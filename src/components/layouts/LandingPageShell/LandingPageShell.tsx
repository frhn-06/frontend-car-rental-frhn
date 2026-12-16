import Footer from "./Footer";
import Navbar from "./Navbar";

type Props = {
  children: React.ReactNode;
  locale: "id" | "en"
}

const LandingPageShell = (props: Props) => {
  const {
    children,
    locale
  } = props;

  return(
    <div className="min-h-250 w-full relative">
      <Navbar locale={locale} />

      {children}

      <Footer />
    </div>
  )  
}

export default LandingPageShell;