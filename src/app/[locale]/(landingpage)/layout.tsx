import LandingPageShell from "@/components/layouts/LandingPageShell/LandingPageShell";
import { getLocale } from "next-intl/server";

type Props = {
  children: React.ReactNode;
}

export default async function LandingPageLayout(props: Props) {
  const {
    children
  } = props;

  const locale = (await getLocale()) as "id" | "en";

  return (
    <LandingPageShell locale={locale}>
      {children}
    </LandingPageShell>
  )
}