import { IUnit } from "@/types/unit";
import { CarFront } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from 'next/image'

type Props = {
  unit: IUnit,
}
const UnitInfo = (props: Props) => {
  const {
    unit
  } = props;

  const t = useTranslations("Customer.DetailBookingPage.UnitInfo")

  return (
    <section className="rounded-xl border bg-card p-4 space-y-4">
      <h2 className="font-semibold">
        {t("title")}
      </h2>

      <div className="flex gap-4">
        <div className="relative h-28 w-36 shrink-0 overflow-hidden rounded-lg bg-muted">
          {unit?.image ? (
            <Image
              src={unit?.image}
              alt={unit?.name}
              fill
              sizes="144px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <CarFront className="size-9 text-muted-foreground" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="font-semibold">
            {unit?.name}
          </h3>

          <p className="text-sm text-muted-foreground">
            {unit?.plat}
          </p>

          <p className="text-xs text-muted-foreground">
            {unit?.transmission}
          </p>

          <p className="text-xs text-muted-foreground">
            {unit?.fuelType}
          </p>
        </div>
      </div>
    </section>
  )
}

export default UnitInfo