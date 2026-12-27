"use client"

import { useTranslations } from "next-intl";
import SelectDate from "./SelectDate";
import { SetStateAction } from "react";

type Props = {
  locale: "id" | "en"

  startInputDate: Date | undefined
  setStartInputDate: React.Dispatch<SetStateAction<Date | undefined>>
  endInputDate: Date | undefined
  setEndInputDate: React.Dispatch<SetStateAction<Date | undefined>>
  startTime: string | undefined
  setStartTime: React.Dispatch<SetStateAction<string | undefined>>
  endTime: string | undefined
  setEndTime: React.Dispatch<SetStateAction<string | undefined>>
}

const HeroSection = (props: Props) => {
  const {
    locale,

    startInputDate,
    setStartInputDate,
    endInputDate,
    setEndInputDate,
    startTime,
    setStartTime,
    endTime,
    setEndTime
  } = props

  const t = useTranslations("UnitPage.HeroSection");


  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-120 py-36 w-full bg-[url('/images/landing-page/family.png')] bg-cover bg-center">
        <div className="absolute inset-0 backdrop-brightness-75" />

        <div className="relative h-full w-full p-4 flex flex-col items-center justify-center gap-6">
          <h1 className="text-4xl md:text-6xl text-white font-bold max-w-6xl text-center">
            {t("title")}
          </h1>
          
          <SelectDate 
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
        </div>
      </div>
    </section>
  )
}

export default HeroSection;