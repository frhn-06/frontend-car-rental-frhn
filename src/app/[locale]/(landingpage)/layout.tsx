import LandingPageShell from "@/components/layouts/LandingPageShell/LandingPageShell";

type Props = {
  children: React.ReactNode;
}

export default function LandingPageLayout(props: Props) {
  const {
    children
  } = props;

  return (
    <LandingPageShell>
      {children}
    </LandingPageShell>
  )
}