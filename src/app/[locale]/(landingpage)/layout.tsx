import LandingPageShell from "@/components/layouts/LandingPageShell/LandingPageShell";
import { getAuthUser } from "@/libs/getUser";
import { getLocale } from "next-intl/server";
import ForceSignOut from "./forcesSignout";
import { IUser } from "@/types/user";

type Props = {
  children: React.ReactNode;
}

export default async function LandingPageLayout(props: Props) {
  const {
    children
  } = props;

  const locale = (await getLocale()) as "id" | "en";

  console.log("sebelum auth ")
  const auth = await getAuthUser();

  if(auth.tokenExpired) {
    return <ForceSignOut />
  }

  return (
    <LandingPageShell 
      locale={locale}
      user={auth?.user  as IUser | null}
    >
      {children}
    </LandingPageShell>
  )
}