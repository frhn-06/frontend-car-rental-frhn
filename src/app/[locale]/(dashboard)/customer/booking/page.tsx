import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import Booking from "@/components/views/Customer/Booking";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking | Car Rental",
};

const PageCustomerBooking = async () => {
  

  return (
    <div className="bg-white h-svh flex flex-col">
      <HeaderDashboard />

      <div className="flex-1 overflow-y-auto">
        <Booking /> 
      </div>
    </div>
  )
}

export default PageCustomerBooking;