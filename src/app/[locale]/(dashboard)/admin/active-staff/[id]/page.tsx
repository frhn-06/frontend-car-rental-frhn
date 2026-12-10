import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import DetailActiveStaff from "@/components/views/Admin/DetailActiveStaff";
import { getServerSession } from "next-auth";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

const PageAdminDetailActiveStaff = async () => {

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
            locale === "id" ? "Detail Karyawan" :
            "Staff Details"
          }
          description={
            locale === "id" ? "Lihat dan kelola informasi karyawan." :
            "View and manage staff member information."
          }
        >
          <DetailActiveStaff locale={locale} />
        </MainDashboard>
      </div>
    </div>
  )
}

export default PageAdminDetailActiveStaff;