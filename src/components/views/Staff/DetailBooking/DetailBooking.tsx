"use client"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import useDetailBooking from "./useDetailBooking";
import { BookingStatus } from "@/types/booking";
import { Badge } from "@/components/ui/badge";
import QRCode from "./QRCode";
import UnitInfo from "./UnitInfo";
import BookingPeriod from "./BookingPeriod";
import PriceInfo from "./PriceInfo";
import DialogCancelBooking from "./DialogCancelBooking";
import { Button } from "@/components/ui/button";
import AlertC from "@/components/customUi/AlertC";
import { IPayment } from "@/types/payment";
import CustomerInfo from "./CustomerInfo";
import { Skeleton } from "@/components/ui/skeleton";
import DialogCreateHandover from "./DialogCreateHandover";

type Props = {
  locale: "id" | "en"
}

const DetailBooking = (props: Props) => {
  const {
    locale
  } = props;

  const {
    statusConfig,

    data,
    isLoading,
    refetch,
    isRefetching,
    error,
    isError,

    payment,
    errorPayment
  } = useDetailBooking()


  const RenderBreadcrumb = () => (
    <Breadcrumb className="mb-4">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/admin/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/staff/booking">
            {locale === "id" ? "Pesanan" : "Booking"}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>
            {locale === "id" ? "Detail pesanan" : "Booking Detail"}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )


  const status = statusConfig[data?.status as BookingStatus]


  const pendingPayment = data?.payments?.find((payment: IPayment) => payment.status === "PENDING")


  const RenderError = () => {
    return (
      <AlertC 
        text={String(error?.message)}
        className="text-base md:text-lg w-full max-w-3xl"
        type="error"        
      />
    )
  }

  
  const RenderLoading = () => {
    return (
      <div className="mx-auto max-w-3xl space-y-5 pb-10">
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-2">
            <Skeleton className="h-6 w-34 border bg-white" />
            <Skeleton className="h-8 w-54 border bg-white" />
          </div>
          <Skeleton className="h-5 w-34 border bg-white" />
        </div>
        <div className="overflow-hidden rounded-2xl bg-card">
          <div className="px-5 py-4 space-y-1">
            <Skeleton className="h-8 w-34" />
            <div className="p-4 flex flex-col items-center justify-center gap-4">
              <Skeleton className="h-6 w-34" />
              <Skeleton className="h-8 w-54" />
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border bg-card">
          <div className="px-5 py-4 space-y-4">
            <Skeleton className="h-8 w-44" />
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-24" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-24" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-24" />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }




  return(
    isError ? (
      RenderError()
    ) : isLoading || isRefetching ? (
      RenderLoading()
    ) : (
      <div>
        {RenderBreadcrumb()}

        <div className="mx-auto max-w-3xl space-y-5 pb-10 mt-8">
        
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-muted-foreground">
                {locale === "id" ? "Detail Pesanan" : "Booking Detail"}
              </p>
              <h1 className="text-xl font-bold">
                {data?.bookingCode}
              </h1>
            </div>
        
            <Badge variant={status?.variant}>
              {status?.label}
            </Badge>
          </div>
        
          {/* QR CODE - PRIORITAS UTAMA */}
          <QRCode
            bookingCode={data?.bookingCode}
            locale={locale}
          />

          {/* CUSTOMER INFO */}
          <CustomerInfo 
            customer={data?.customer}
            locale={locale}
          />
        
          {/* UNIT INFORMATION */}
          <UnitInfo 
            unit={data?.unit}
            locale={locale}
          />
        
          {/* BOOKING PERIOD */}
          <BookingPeriod
            start={new Date(data?.startAt)}
            end={new Date(data?.endAt)}
            locale={locale}
          />
        
          {/* PRICE INFORMATION */}
          <PriceInfo 
            dailyRate={Number(data?.dailyRate)}
            totalPrice={Number(data?.totalPrice)}
            discount={data?.discount}
            payments={data?.payments}
            locale={locale}
          />
        
          {/* ACTIONS - PENDING ONLY */}
          {data?.status === "PENDING_PAYMENT" && (
            <>
              <section className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <DialogCancelBooking 
                  data={data}
                  refetch={refetch}
                />
        
                <Button
                  disabled={!pendingPayment?.snapToken}
                  onClick={() => {
                    if (pendingPayment) payment()
                  }}
                >
                  Bayars
                </Button>
              </section>
                
              {errorPayment && (
                <AlertC 
                  text={errorPayment}
                  type="error"
                  size="small"
                  className="mt-2"
                />
              )}
            </>
          )}

          {data?.status === "CONFIRMED" && (
            <DialogCreateHandover 
              refetch={refetch}
              booking={data}
              locale={locale}
            />
          )}
        </div>
      </div>
    )
  )
}

export default DetailBooking