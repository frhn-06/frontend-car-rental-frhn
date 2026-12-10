import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import ActiveStaff from "@/components/views/Admin/ActiveStaff";
import { getLocale } from "next-intl/server";


const PageAdminActiveStaff = async () => {

  const locale = (await getLocale()) as "id" | "en";

  return (
    <div className="h-svh flex flex-col">
      <HeaderDashboard />

      <div className="flex-1 overflow-y-auto">
        <MainDashboard 
          title={
            locale === "id" ? "Karyawan Aktif" :
            "Kelola daftar karyawan yang memiliki akses aktif ke sistem."
          }
          description={
            locale === "id" ? "Staff aktif." :
            "Manage the list of staff members with active access to the system."
          }
        >
          <ActiveStaff
            locale={locale}
          />
        </MainDashboard>
      </div>
    </div>
  )
}

export default PageAdminActiveStaff;