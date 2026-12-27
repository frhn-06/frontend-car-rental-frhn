import { convertToLocaleDateFull } from "@/utils/convert";
import { Clock } from "lucide-react";
import { useTranslations } from "next-intl";

type Props = {
  expiredAt: Date
}

const PendingNotice = (props: Props) => {
  const {
    expiredAt
  } = props;

  const t = useTranslations("Customer.DetailBookingPage.PendingNotice")

  return (
    <section className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
      <div className="flex items-start gap-3">
        <Clock className="mt-0.5 size-5 text-amber-600" />

        <div className="space-y-1">
          <h2 className="font-semibold">
            {t("title")}
          </h2>

          <p className="text-sm text-muted-foreground">
            {t("description")}
          </p>

          {expiredAt && (
            <p className="pt-1 text-xs font-medium text-amber-700 dark:text-amber-400">
              {t("expiredInfo", {expiredAt: convertToLocaleDateFull(expiredAt)})}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default PendingNotice