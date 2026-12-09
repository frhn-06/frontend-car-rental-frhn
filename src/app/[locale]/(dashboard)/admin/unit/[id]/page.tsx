import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import DetailUnit from "@/components/views/Admin/DetailUnit";
import { getServerSession } from "next-auth";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

const PageAdminDetailUnit = async () => {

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
            locale === "id" ? "Detail Unit" :
            "Unit Details"
          }
          description={
            locale === "id" ? "Lihat dan kelola informasi, foto, serta pengaturan kendaraan." :
            "View and manage vehicle information, images, and settings."
          }
        >
          <DetailUnit locale={locale} />
        </MainDashboard>
      </div>
    </div>
  )
}

export default PageAdminDetailUnit;