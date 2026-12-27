import { IBooking } from "@/types/booking"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Copy } from "lucide-react"
import { convertIDR, convertToLocaleDateFull } from "@/utils/convert"
import { Link } from "@/i18n/navigation"

type Props = {
  data: IBooking
}
const CardBooking = (props: Props) => {
  const {
    data
  } = props;

  
  
  const statusConfig = {
		COMPLETED: {
			label: "Completed",
			variant: "secondary" as const,
		},
		CANCELLED: {
			label: "Cancelled",
			variant: "default" as const,
		},
		EXPIRED: {
			label: "Expired",
			variant: "outline" as const,
		},
	};

	const status = statusConfig[data?.status as "COMPLETED" | "CANCELLED" | "EXPIRED"];
	
	const copyBookingCode = async () => {
    await navigator.clipboard.writeText(data?.bookingCode);
  };

  return (
    <div
      key={data?.id}
      className="group rounded-xl border bg-card p-3 transition hover:border-primary/40 hover:shadow-sm"
    >
      <div className="flex items-center gap-3">
        {/* Unit image */}
        <div className="relative size-19 shrink-0 overflow-hidden rounded-lg bg-muted">
          {data?.unit?.image ? (
            <Image
              src={data.unit.image}
              alt={data.unit.name}
              fill
              sizes="76px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
              No Image
            </div>
          )}
        </div>

        {/* Booking information */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm md:text-base font-semibold">
              {data?.unit?.name}
            </h3>

            <Badge 
              variant={status?.variant} 
              className="shrink-0 text-xs md:text-sm"
            >
              {status?.label}
            </Badge>
          </div>

          <button
            type="button"
            onClick={copyBookingCode}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
          >
            {data?.bookingCode}
            <Copy className="size-3" />
          </button>

          <p className="text-sm md:text-base font-semibold text-primary">
            {convertIDR(Number(data?.totalPrice))}
          </p>

          <p className="truncate text-xs md:text-sm text-muted-foreground">
            {convertToLocaleDateFull(new Date(data?.startAt))}
            {" – "}
            {convertToLocaleDateFull(new Date(data?.endAt))}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-3 flex items-center justify-end gap-2 border-t pt-2">
        <Button variant="ghost" size="sm">
          <Link href={`/customer/booking/${data?.bookingCode}`}>
            Detail
          </Link>
        </Button>
      </div>
    </div>
  )
}

export default CardBooking