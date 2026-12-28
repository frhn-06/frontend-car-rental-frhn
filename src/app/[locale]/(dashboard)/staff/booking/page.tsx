import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import Booking from "@/components/views/Staff/Booking";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";

export const metadata: Metadata = {
  title: "Booking | Car Rental",
};

const PageStaffBooking = async () => {
  
  const locale = (await getLocale()) as "id" | "en";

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
          <Booking locale={locale} />
        </MainDashboard>
      </div>
    </div>
  )
}

export default PageStaffBooking;