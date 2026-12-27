"use client";


import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import useDetailBooking from "./useDetailBooking";
import { IPayment } from "@/types/payment";
import QRCode from "./QRCode";
import BookingPeriod from "./BookingPeriod";
import PendingNotice from "./PendingNotice";
import { BookingStatus } from "@/types/booking";
import AlertC from "@/components/customUi/AlertC";
import { Skeleton } from "@/components/ui/skeleton";
import DialogCancelBooking from "./DialogCancelBooking";
import { useTranslations } from "next-intl";
import UnitInfo from "./UnitInfo";
import PriceInfo from "./PriceInfo";



type Props = {
  locale: "id" | "en"
}

const DetailBooking = (props: Props) => {
  const {
    locale
  } = props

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




  const status = statusConfig[data?.status as BookingStatus];


  const showQRCode = !["PENDING_PAYMENT", "CANCELLED", "EXPIRED",].includes(data?.status);

  const pendingPayment = data?.payments?.find(
    (payment: IPayment) => payment.status === "PENDING"
  );


  const t = useTranslations("Customer.DetailBookingPage")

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
        <div className="overflow-hidden rounded-2xl border bg-card">
          <div className="px-5 py-4 border-b border-muted-foreground space-y-1">
            <Skeleton className="h-8 w-34" />
            <Skeleton className="h-5 w-full max-w-4xl" />
          </div>

          <div className="flex flex-col items-center gap-3 p-6">
            <Skeleton className="rounded-xl h-60 w-60 " />
          </div>
        </div>
      </div>
    )
  }


  return (
    isError ? (
      RenderError()
    ) : isLoading || isRefetching ? (
      RenderLoading()
    ) : (
      <div className="mx-auto max-w-3xl space-y-5 pb-10">

        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">
              {t("title")}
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
          showQRCode={showQRCode}
          bookingCode={data?.bookingCode}
          locale={locale}
        />

        {/* PENDING NOTICE */}
        {data?.status === "PENDING_PAYMENT" && (
          <PendingNotice 
            expiredAt={new Date(data?.expiredAt)}
          />
        )}

        {/* UNIT INFORMATION */}
        <UnitInfo 
          unit={data?.unit}
        />

        {/* BOOKING PERIOD */}
        <BookingPeriod
          start={new Date(data?.startAt)}
          end={new Date(data?.endAt)}
        />

        {/* PRICE INFORMATION */}
        <PriceInfo 
          dailyRate={Number(data?.dailyRate)}
          totalPrice={Number(data?.totalPrice)}
          discount={data?.discount}
          payments={data?.payments}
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
                {t("paymentButton")}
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
          <AlertC
            text={t("confirmedInfo")}
            type="success"
            className="bg-green-500/5 text-green-700"
          />
        )}

        {data?.status === "ONGOING" && (
          <AlertC
            text={t("ongoingInfo")}
            type="primary"
            className="bg-blue-500/5 text-blue-700"
          />
        )}

      </div>
    )
  )
}



export default DetailBooking