import { convertFormatDate2, convertFormatTime } from "@/utils/convert";
import { CalendarDays } from "lucide-react";

type Props = {
  start: Date,
  end: Date
  locale: "id" | "en"
}
const BookingPeriod = (props: Props) => {
  const {
    start,
    end,
    locale
  } = props;


  return (
    <section className="rounded-xl border bg-card p-4 space-y-4">
      <h2 className="font-semibold">
        {locale === "id" ? "Periode Penyewaan" : "Rental Period"}
      </h2>
    
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="size-4" />
            {locale === "id" ? "Waktu Pengambilan" : "Pickup Time"}
          </p>
          <p className="text-sm font-semibold">
            {convertFormatDate2(start)}
          </p>
          <p className="text-sm text-muted-foreground">
            {convertFormatTime(start)} WIB
          </p>
        </div>
    
        <div className="space-y-1">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="size-4" />
            {locale === "id" ? "Waktu Pengembalian" : "Return Time"}
          </p>
          <p className="text-sm font-semibold">
            {convertFormatDate2(end)}
          </p>
          <p className="text-sm text-muted-foreground">
            {convertFormatTime(end)} WIB
          </p>
        </div>
      </div>
    </section>
  )
}

export default BookingPeriod