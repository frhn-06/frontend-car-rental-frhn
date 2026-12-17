"use client"
import HeroSection from "./HeroSection"
import { IUnit } from "@/types/unit"
import UnitsSection from "./UnitsSection"

type Props = {
  units: {
    data: IUnit[] | [],
    pagination: {total: number; limit: number; totalPage: number}
  }
  locale: "id" | "en"
}
const Units = (props: Props) => {
  const {
    units,
    locale
  } = props;

  return (
    <div>
      <HeroSection locale={locale} />

      <UnitsSection data={units.data} pagination={units.pagination} locale={locale} />
    </div>
  )
}

export default Units