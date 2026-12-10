import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import NonActiveStaff from "@/components/views/Admin/NonActiveStaff";
import { getLocale } from "next-intl/server";


const PageAdminNonActiveStaff = async () => {

  const locale = (await getLocale()) as "id" | "en";

  return (
    <div className="h-svh flex flex-col">
      <HeaderDashboard />

      <div className="flex-1 overflow-y-auto">
        <MainDashboard 
          title={
            locale === "id" ? "Karyawan Nonaktif" :
            "Inactive Staff"
          }
          description={
            locale === "id" ? "Kelola daftar karyawan yang sudah dinonaktifkan." :
            "Manage the list of staff members who have been deactivated."
          }
        >

          <NonActiveStaff
            locale={locale}
          />
          
        </MainDashboard>
      </div>
    </div>
  )
}

export default PageAdminNonActiveStaff;