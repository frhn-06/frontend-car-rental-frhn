"use client"
import HeroSection from "./HeroSection"
import { IUnit } from "@/types/unit"
import UnitsSection from "./UnitsSection"

type Props = {
  units: IUnit[]
  locale: "id" | "en"
}
const Units = (props: Props) => {
  const {
    units,
    locale
  } = props;

  return (
    <div>
      <HeroSection />

      <UnitsSection data={units} locale={locale} />
    </div>
  )
}

export default Units