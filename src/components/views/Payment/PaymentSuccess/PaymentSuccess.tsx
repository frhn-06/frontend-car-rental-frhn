import AlertC from "@/components/customUi/AlertC"
import { Link } from "@/i18n/navigation"
import { IPayment } from "@/types/payment"
import { convertIDR, convertToLocaleDateFull } from "@/utils/convert"
import { ArrowLeft, CalendarDays, CarFront, CheckCircle2, Clock3, CreditCard, ReceiptText } from "lucide-react"
import { useTranslations } from "next-intl"

type Props = {
  locale: "id" | "en"
  data: IPayment
}

const PaymentSuccess = (props: Props) => {
  const {
    locale,
    data
  } = props

  const paymentTypeLabel: Record<string, string> = {
    FULL_PAYMENT: "Pembayaran Penuh",
    DOWN_PAYMENT: "Uang Muka (DP)",
    REMAINING_PAYMENT: "Pelunasan",
  };

  const t = useTranslations("PaymentPage.Success")

  return (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="flex size-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 size={48} strokeWidth={1.8} />
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            {t("HeaderAndAmount.title")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t("HeaderAndAmount.description")}
          </p>
        </div>
      </div>

      {/* Payment Amount */}
      <div className="rounded-xl border bg-card p-6 text-center shadow-sm">
        <p className="text-sm text-muted-foreground">
          {t("HeaderAndAmount.amountTitle")}
        </p>

        <p className="mt-2 text-3xl font-bold tracking-tight text-emerald-600">
          {convertIDR(Number(data.amount))}
        </p>

        <div className="mt-3 flex items-center justify-center gap-2">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            {data.status}
          </span>
        </div>
      </div>

      {/* Booking Information */}
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b p-5">
          <ReceiptText size={20} />
          <h2 className="font-semibold">
            {t("BookingInformation.title")}
          </h2>
        </div>

        <div className="space-y-4 p-5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {t("BookingInformation.list.bookingCodeItem")}
            </span>
            <span className="text-sm font-semibold">
              {data.booking.bookingCode}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {t("BookingInformation.list.bookingStatusItem")}
            </span>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              {data.booking.status}
            </span>
          </div>

          <div className="border-t pt-4">
            <div className="mb-3 flex items-center gap-2">
              <CalendarDays size={18} className="text-muted-foreground" />
              <span className="text-sm font-semibold">
                {t("BookingInformation.list.bookingPeriodeItem.title")}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-muted/60 p-3">
                <p className="mb-1 text-xs text-muted-foreground">
                  {t("BookingInformation.list.bookingPeriodeItem.start")}
                </p>
                <p className="text-sm font-medium">
                  {convertToLocaleDateFull(new Date(data.booking.startAt))}
                </p>
              </div>

              <div className="rounded-lg bg-muted/60 p-3">
                <p className="mb-1 text-xs text-muted-foreground">
                  {t("BookingInformation.list.bookingPeriodeItem.end")}
                </p>
                <p className="text-sm font-medium">
                  {convertToLocaleDateFull(new Date(data.booking.endAt))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Details */}
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b p-5">
          <CreditCard size={20} />
          <h2 className="font-semibold">
            {t("PaymentDetail.title")}
          </h2>
        </div>

        <div className="space-y-4 p-5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {t("PaymentDetail.title.list.idTransactionItem")}
            </span>
            <span className="max-w-[60%] break-all text-right text-xs font-medium">
              {data.orderId}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {t("PaymentDetail.title.list.paymentTypeItem")}
            </span>
            <span className="text-right text-sm font-medium">
              {paymentTypeLabel[data.type] ?? data.type}
              {/* { data.type} */}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
              {t("PaymentDetail.title.list.paymentMethodItem")}
            </span>
            <span className="text-sm font-medium">
              {data.method}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted-foreground">
               {t("PaymentDetail.title.list.paymentDateItem")}
            </span>
            <span className="text-right text-sm font-medium">
              {data.paidAt
                  ? convertToLocaleDateFull(data.paidAt)
                  : "-"}
            </span>
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center justify-between gap-4">
              <span className="font-semibold">
                {t("PaymentDetail.title.list.totalItem")}
              </span>
              <span className="text-lg font-bold">
                {convertIDR(Number(data.amount))}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Notice */}
      <AlertC 
        text={t("Alert.text")}
        icon={(
          <Clock3 size={18} className="shrink-0" />
        )}
        type="primary"
      />


      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border bg-background px-5 py-3 text-sm font-semibold transition hover:bg-muted"
        >
          <ArrowLeft size={17} />
          {t("Action.backButton")}
        </Link>

        <Link
          href="/customer/booking"
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          <CarFront size={18} />
          {t("Action.backshowMyBookingButtonButton")}
        </Link>
      </div>
    </div>
  )
}

export default PaymentSuccess