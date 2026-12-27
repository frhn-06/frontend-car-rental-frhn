import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import Booking from "@/components/views/Customer/Booking";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";

export const metadata: Metadata = {
  title: "Booking | Car Rental",
};

const PageCustomerBooking = async () => {
  

  const locale = (await getLocale()) as "id" | "en";

  return (
    <div className="bg-white h-svh flex flex-col">
      <HeaderDashboard />

      <Booking /> 
    </div>
  )
}

export default PageCustomerBooking;