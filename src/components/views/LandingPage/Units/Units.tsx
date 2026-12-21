"use client"
import HeroSection from "./HeroSection"
import { IUnit } from "@/types/unit"
import UnitsSection from "./UnitsSection"
import { useState } from "react"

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

  const [startInputDate, setStartInputDate] = useState<Date>()
  const [endInputDate, setEndInputDate] = useState<Date>()
  const [startTime, setStartTime] = useState<string>()
  const [endTime, setEndTime] = useState<string>()

  const clearInputSelectDate = () => {
    setStartInputDate(undefined)
    setEndInputDate(undefined)
    setStartTime(undefined)
    setEndTime(undefined)
  }

  return (
    <div>
      <HeroSection 
        locale={locale}

        startInputDate={startInputDate}
        setStartInputDate={setStartInputDate}
        endInputDate={endInputDate}
        setEndInputDate={setEndInputDate}
        startTime={startTime}
        setStartTime={setStartTime}
        endTime={endTime}
        setEndTime={setEndTime}
      />

      <UnitsSection 
        data={units.data} 
        pagination={units.pagination} 
        locale={locale}

        clearInputSelectDate={clearInputSelectDate}
      />
    </div>
  )
}

export default Units