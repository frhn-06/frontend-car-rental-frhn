"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import useBooking from "./useBooking"
import NewBooking from "./NewBooking"
import HistoryBooking from "./HistoryBooking"
import { useTranslations } from "next-intl"


const Booking = () => {
  const {
    dataMyBookings,
    isLoadingMyBookings,
    isRefetchingMyBookings,
    refetchMyBookings,
    isErrorMyBookings,
    errorMyBookings,
  } = useBooking()

  const t = useTranslations("Customer.BookingPage")

  return (
    <div className="p-4 space-y-8">
      <h1 className="text-2xl md:text-3xl font-bold">
        {t("title")}
      </h1>


      <div>
        <Tabs 
          defaultValue="overview" 
          className="w-full max-w-3xl space-y-2"
        >
          <TabsList>
            <TabsTrigger value="new">
              {t("Tabs.trigger.new")}
            </TabsTrigger>
            <TabsTrigger value="history">
              {t("Tabs.trigger.history")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="new">
            <NewBooking 
              bookings={dataMyBookings?.data?.newBookings} 
              isLoading={isLoadingMyBookings}
              isError={isErrorMyBookings}
              errorMessage={errorMyBookings?.message ?? ""}
              refetch={refetchMyBookings}
              isRefetching={isRefetchingMyBookings}
            />
          </TabsContent>
          <TabsContent value="history">
            <HistoryBooking 
              bookings={dataMyBookings?.data?.historyBookings} 
              isLoading={isLoadingMyBookings}
              isError={isErrorMyBookings}
              errorMessage={errorMyBookings?.message ?? ""}
            />
          </TabsContent>
     
        </Tabs>
      </div>
    </div>
  )
}
export default Booking