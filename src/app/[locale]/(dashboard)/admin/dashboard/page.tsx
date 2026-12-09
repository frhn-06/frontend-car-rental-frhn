
import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import type { Metadata } from "next";



export const metadata: Metadata = {
  title: "Admin | Car Rental",
  description: "admin",
};

const PageAdminDashboard = () => {
  return (
    <div className="h-svh flex flex-col">
      <HeaderDashboard />

      <div className="flex-1 overflow-y-auto">
        <MainDashboard>
          dashboard admin
        </MainDashboard>
      </div>
    </div>
  )
}

export default PageAdminDashboard;