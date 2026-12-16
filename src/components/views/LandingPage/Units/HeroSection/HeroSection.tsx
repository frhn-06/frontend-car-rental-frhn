"use client"

import { useState } from "react";
import SelectDate from "./SelectDate";


const HeroSection = () => {

  const [startDate, setStartDate] = useState<string>();
  const [endDate, setEndDate] = useState<string>();


  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-120 py-36 w-full bg-[url('/images/landing-page/family.png')] bg-cover bg-center">
        <div className="absolute inset-0 backdrop-brightness-75" />

        <div className="relative h-full w-full p-4 flex flex-col items-center justify-center gap-6">
          <h1 className="text-4xl md:text-6xl text-white font-bold">
            Temukan promo rental mobil terbaik
          </h1>
          
          <SelectDate 
            setStartDate={setStartDate}
            setEndDate={setEndDate}
          />
        </div>
      </div>
    </section>
  )
}

export default HeroSection;