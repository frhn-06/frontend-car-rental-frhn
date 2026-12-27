import { convertFormatDate2, convertFormatTime } from "@/utils/convert";
import { CalendarDays, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

type Props = {
  start: Date,
  end: Date
}
const BookingPeriod = (props: Props) => {
  const {
    start,
    end
  } = props;

  const t = useTranslations("Customer.DetailBookingPage.BookingPeriod")

  return (
    <section className="rounded-xl border bg-card p-4 space-y-4">
      <h2 className="font-semibold">
        {t("title")}
      </h2>
    
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="size-4" />
            {t("start")}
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
            {t("end")}
          </p>
          <p className="text-sm font-semibold">
            {convertFormatDate2(end)}
          </p>
          <p className="text-sm text-muted-foreground">
            {convertFormatTime(end)} WIB
          </p>
        </div>
      </div>
    
      <div className="flex items-center gap-2 border-t pt-3 text-sm text-muted-foreground">
        <MapPin className="size-4 shrink-0" />
        {t("info")}
      </div>
    </section>
  )
}

export default BookingPeriod