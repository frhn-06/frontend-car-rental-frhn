"use client"
import HeroSection from "./HeroSection"
import { IUnit } from "@/types/unit"
import UnitsSection from "./UnitsSection"

type Props = {
  units: IUnit[]
}
const Units = (props: Props) => {
  const {
    units
  } = props;

  return (
    <div>
      <HeroSection />

      <UnitsSection data={units} />
    </div>
  )
}

export default Units