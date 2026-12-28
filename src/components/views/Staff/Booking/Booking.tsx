"use client"
import CardBooking from "./CardBooking"
import useBooking from "./useBooking"
import { useEffect } from "react"
import SelectPaginationC from "@/components/customUi/SelectPaginationC"
import FilterBooking from "./FilterBooking"
import AlertC from "@/components/customUi/AlertC"
import { Skeleton } from "@/components/ui/skeleton"
import { Card } from "@/components/ui/card"

type Props = {
  locale: "id" | "en"
}
const Booking = (props: Props) => {
  const {
    locale
  } = props;

  const {
    dataStaffFindAllBooking,
    isLoadingStaffFindAllBooking,
    isErrorStaffFindAllBooking,
    errorStaffFindAllBooking,

    setQeury,

    currentPage,
    currentLimit,
    currentStatus,
    currentCode,
    currentPayment,

    handleSelectPagination,
    handleSearchCode,
    handleSelectLimit,
    handleSelectStatus,
    handleSelectPayment
  } = useBooking()


  useEffect(() => {
    setQeury()
  },[currentCode, currentLimit, currentPage, currentStatus, currentPayment])


  const RenderError = () => (
    <AlertC 
      text={errorStaffFindAllBooking?.message || ""} 
      className="text-lg md:text-xl"
    />
  )


  const RenderLoading = () => (
    <div className="relative flex flex-col gap-6">
      <div className="space-y-4">       
        <Skeleton className="rounded-lg h-8 w-76 bg-[#efefef]" />
        <div className="flex flex-wrap gap-1 items-end justify-between">
          <Skeleton className="rounded-lg h-8 w-46 bg-[#efefef]" />
          <Skeleton className="rounded-lg h-8 w-46 bg-[#efefef]" />
          <Skeleton className="rounded-lg h-8 w-46 bg-[#efefef]" />
        </div>
      </div>

      <Card className="p-1">
        <div className="flex flex-col gap-1">
          {Array.from({length: 3}).map((_,i) => (
            <div
              key={i}
              className="rounded-xl border bg-card p-4"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <Skeleton className="relative h-16 w-24 shrink-0 rounded-lg" />
                  <div className="space-y-1">
                    <Skeleton className="rounded-lg h-7 w-36" />
                    <Skeleton className="rounded-lg h-7 w-36" />
                    <Skeleton className="rounded-lg h-7 w-36" />
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="space-y-1">
                    <Skeleton className="rounded-lg h-7 w-36" />
                    <Skeleton className="rounded-lg h-7 w-36" />
                    <Skeleton className="rounded-lg h-7 w-36" />
                  </div>
                </div>
                <div className="flex items-end lg:items-start gap-4 justify-between">
                  <div className="space-y-1.5">
                    <Skeleton className="rounded-lg h-5 w-24" />
                    <Skeleton className="rounded-lg h-5 w-24" />
                  </div>
                  <div className="space-y-1.5">
                    <Skeleton className="rounded-lg h-5 w-24" />
                    <Skeleton className="rounded-lg h-5 w-24" />
                  </div>
                  <Skeleton className="rounded-lg h-5 w-12" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )


  const RenderNotFound = () => (
    <div className="p-4 h-24 flex flex-col items-center justify-center">
      <p className="md:text-lg text-muted-foreground">
        {locale === "id" ? "Data booking kosong" : "Bookings is not found"}
      </p>
    </div>
  )

  return (
    isErrorStaffFindAllBooking ? (
      RenderError()
    ) : isLoadingStaffFindAllBooking ? (
      RenderLoading()
    ) : (
      <div className="relative flex flex-col gap-6">
        <FilterBooking
          locale={locale}

          limit={currentLimit}
          bookingStatus={currentStatus}
          paymentStatus={currentPayment}

          onLimit={handleSelectLimit}
          onSelectBookingStatus={handleSelectStatus}
          onSelectPaymentStatus={handleSelectPayment}
          onSearch={handleSearchCode}      
        />


        {dataStaffFindAllBooking?.data?.length > 1 ? (
          <CardBooking 
            bookings={dataStaffFindAllBooking?.data || []}
            locale={locale}
          />
        ):(
          RenderNotFound()
        )}
        

        {dataStaffFindAllBooking?.pagination?.totalPage > 1 && (
          <SelectPaginationC 
            currentPage={currentPage} 
            totalPage={dataStaffFindAllBooking?.pagination?.totalPage} 
            onSelectPagination={handleSelectPagination} 
          />
        ) }
      </div>
    )
  )
}

export default Booking