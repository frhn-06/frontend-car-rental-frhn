import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import DashboardShell from "@/components/layouts/DashboardShell";
import { redirect } from "@/i18n/navigation";
import { getServerSession } from "next-auth";
import { getLocale } from "next-intl/server";

type Props = {
  children: React.ReactNode;
}

export default async function DashboardLayout(props: Props) {
  const {
    children
  } = props;

  const locale = (await getLocale()) as "id" | "en";

  const session = await getServerSession(authOptions);
  if(!session) {
    redirect({
      href: "/login",
      locale
    })
  }

  const user = session?.user;
  
  return (
    <DashboardShell user={user} locale={locale}>
      {children}
    </DashboardShell>
  )
}
