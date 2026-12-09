import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import UnavailableUnit from "@/components/views/Admin/UnavailableUnit";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getLocale } from "next-intl/server";



export const metadata: Metadata = {
  title: "Admin | Car Rental",
  description: "admin",
};

const PageAdminUnavailableUnit = async () => {

  const locale = (await getLocale()) as "id" | "en";


  return (
    <div className="h-svh flex flex-col">
      <HeaderDashboard />

      <div className="flex-1 overflow-y-auto">
        <MainDashboard 
          title={
            locale === "id" ? "Unit Tidak Tersedia" :
            "Unavailable Units"
          }
          description={
            locale === "id" ? "Kelola unit kendaraan yang sedang tidak tersedia untuk disewakan." :
            "Manage vehicles that are currently unavailable for rental."
          }
        >
          <UnavailableUnit locale={locale} />
        </MainDashboard>
      </div>
    </div>
  )
}

export default PageAdminUnavailableUnit;