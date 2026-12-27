import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import Booking from "@/components/views/Customer/Booking";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking | Car Rental",
};

const PageCustomerBooking = async () => {
  

  return (
    <div className="h-svh flex flex-col">
      <HeaderDashboard />

      <div className="flex-1 overflow-y-auto">
        <MainDashboard>
          <Booking /> 
        </MainDashboard>
      </div>
    </div>
  )
}

export default PageCustomerBooking;