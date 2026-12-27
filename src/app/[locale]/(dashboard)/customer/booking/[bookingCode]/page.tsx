import HeaderDashboard from "@/components/layouts/DashboardShell/HeaderDashboard";
import MainDashboard from "@/components/layouts/DashboardShell/MainDashboard";
import DetailBooking from "@/components/views/Customer/DetailBooking";
import { getServerSession } from "next-auth";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

const PageCustomerDetailBooking = async () => {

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
        <MainDashboard>
          <DetailBooking locale={locale} />
        </MainDashboard>
      </div>
    </div>
  )
}

export default PageCustomerDetailBooking;