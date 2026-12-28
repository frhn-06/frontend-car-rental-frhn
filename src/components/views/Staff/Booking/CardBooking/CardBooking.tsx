import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Link } from "@/i18n/navigation"
import { IBooking } from "@/types/booking"
import { cls } from "@/utils/cls"
import { convertIDR, convertToLocaleDateFull } from "@/utils/convert"
import { CalendarDays, CarFront, CircleUserRound, CreditCard, Info } from "lucide-react"
import Image from "next/image"


type Props = {
  bookings: IBooking[]
  locale: "id" | "en"
}
const CardBooking = (props: Props) => {
  const {
    bookings,
    locale,
  } = props
  

  const bookingStatus: Record<
    string,
    { label: string; className: string }
  > = {
    PENDING_PAYMENT: {
      label: locale === "id" ? "Menunggu Pembayaran" : "Pending Payment",
      className: "bg-yellow-100 text-yellow-700",
    },
    CONFIRMED: {
      label: locale === "id" ? "Dikonfirmasi" : "Confirmed",
      className: "bg-blue-100 text-blue-700",
    },
    ONGOING: {
      label: locale === "id" ? "Sedang Disewa" : "On Going",
      className: "bg-indigo-100 text-indigo-700",
    },
    COMPLETED: {
      label: locale === "id" ? "Selesai" : "Completed",
      className: "bg-green-100 text-green-700",
    },
    CANCELLED: {
      label: locale === "id" ?  "Dibatalkan" : "Cancelled",
      className: "bg-red-100 text-red-700",
    },
    EXPIRED: {
      label: locale === "id" ?  "Kedaluwarsa" : "Expired",
      className: "bg-gray-100 text-gray-600",
    },
  };


  return (
    <Card className="p-1">
      <div className="flex flex-col gap-1">
        {bookings?.map((data) => {

          const status = bookingStatus[data?.status] ?? {
            label: data?.status,
            className: "bg-gray-100 text-gray-600",
          };

          const isPaid = data.payments?.some((payment) => {
            return payment.status === "SUCCESS" && (payment.type === "FULL_PAYMENT" || payment.type === "REMAINING_PAYMENT")
          })

          return (
            <div 
              key={data.id}
              className="rounded-xl border bg-card p-4 transition-colors hover:bg-muted/30"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
                {/* Unit */}
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
                    {data?.unit?.image ? (
                      <Image
                        src={data?.unit?.image}
                        alt={data?.unit?.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <CarFront className="size-7 text-muted-foreground" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-lg md:text-xl font-semibold">
                      {data?.unit?.name}
                    </p>
                    <p className="truncate text-sm md:text-base text-muted-foreground">
                      {data?.unit?.plat}
                    </p>
                    <p className="truncate text-xs md:text-sm text-muted-foreground font-medium">
                      {data?.bookingCode}
                    </p>
                  </div>
                </div>

                {/* Customer */}
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="flex items-center gap-1 text-xs md:text-sm text-muted-foreground">
                    <CircleUserRound className="size-4" />
                    <span>Customer</span>
                  </p>
                  <p className="truncate text-sm md:text-base font-medium">
                    {data?.customer?.name}
                  </p>
                  <p className="truncate text-xs md:text-sm text-muted-foreground">
                    {data?.customer?.email}
                  </p>
                </div>

                <div className="flex items-end lg:items-start gap-4 justify-between">
                  {/* Payment */}
                  <div className="space-y-1.5">
                    <p className="flex items-center gap-1 text-xs md:text-sm text-muted-foreground">
                      <CreditCard className="size-4" />
                      <span>Pembayaran</span>
                    </p>
                    <Badge
                      variant="outline"
                      className={cls("text-xs md:text-sm" , {
                        "border-green-200 bg-green-50 text-green-700" : isPaid,
                        "border-yellow-200 bg-yellow-50 text-yellow-700" : !isPaid

                      })}
                    >
                      {isPaid ? "Lunas" : "Belum Lunas"}
                    </Badge>
                    <p className="text-xs md:text-sm text-muted-foreground font-medium">
                      {convertIDR(Number(data?.totalPrice))}
                    </p>
                  </div>

                  {/* Booking status */}
                  <div className="space-y-1.5">
                    <p className="text-xs md:text-sm text-muted-foreground">
                      Status
                    </p>
                    <Badge>
                      {status?.label}
                    </Badge>
                  </div>

                  {/* Detail */}
                  <Link 
                    href={`/staff/booking/${data?.bookingCode}`}
                    className="flex items-center gap-1 py-1 px-2 rounded-xl bg-gray-200"
                  >
                    <Info className="size-4" />
                    <span>Detail</span>
                  </Link>
                </div>
              </div>

              {/* Rental period */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-3 text-xs md:text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <CalendarDays className="size-3.5" />
                  {convertToLocaleDateFull(new Date(data?.startAt))}
                </span>
                <span>
                  {locale === "id" ? "hingga" : "to"}
                </span>
                <span>{convertToLocaleDateFull(new Date(data?.endAt))}</span>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

export default CardBooking