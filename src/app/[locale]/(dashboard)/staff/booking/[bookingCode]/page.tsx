import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import DetailBooking from "@/components/views/Staff/DetailBooking";
import { getServerSession } from "next-auth";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

const PageStaffrDetailBooking = async () => {

  const locale = (await getLocale()) as "id" | "en";

  const session = await getServerSession();
  const user = session?.user;
  if(!user) {
    notFound();
  }

  return (
    <div className="h-svh flex flex-col">
      <HeaderDashboard />

      <div className="flex-1 overflow-y-auto">
        <MainDashboard
          title={
            locale === "id" ? "Manajemen Unit" :
            "Unit Management"
          }
          description={
            locale === "id" ? "Kelola seluruh unit kendaraan rental." :
            "Manage all rental vehicle units."
          }
        >
          <DetailBooking 
            locale={locale}
          />
        </MainDashboard>
      </div>
    </div>
  )
}

export default PageStaffrDetailBooking;