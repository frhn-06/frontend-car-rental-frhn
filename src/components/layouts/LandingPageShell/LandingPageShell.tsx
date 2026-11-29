type Props = {
  children: React.ReactNode;
}

const LandingPageShell = (props: Props) => {
  const {
    children
  } = props;

  return(
    <div className="min-h-[2000px] w-full">
      {children}
    </div>
  )  
}

export default LandingPageShell;