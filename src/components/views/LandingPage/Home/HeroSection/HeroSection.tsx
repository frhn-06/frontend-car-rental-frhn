"use client"

import { Link } from "@/i18n/navigation"
import { UnitTypes } from "@/localconfigs/unitconfig"
import { useTranslations } from "next-intl"
import Image from "next/image"

const HeroSection = () => {
  const t = useTranslations("HomePage.HeroSection")
  


  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="relative bg-white isolate min-h-130 overflow-hidden p-4 md:p-8 w-full max-w-7xl mx-auto">

        {/* Hero content */}
        <div className="relative z-10 flex min-h-130 items-center px-8 w-full max-w-6xl pt-24 pb-48 md:pb-24">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              {t("slogan")}
            </h1>

            <p className="mt-5 text-muted-foreground">
              {t("description")}
            </p>

            <div className="flex flex-wrap gap-3 mt-6 w-full max-w-md">
              {UnitTypes.map((unit, i) => (
                <Link 
                  key={i}
                  href={`/unit?category=${unit.href}#unit-list`}
                  className="flex items-center gap-2 text-white rounded-lg bg-primary px-6 py-3 text-xs md:text-sm"
                >
                  <div className="w-8 h-8">
                    {unit.icon}
                  </div>
                  {unit.text}
                </Link>
              ))}
            </div>
           
          </div>
        </div>


        {/* Green decorative shape */}
        <div
          className="absolute inset-x-0 bottom-0 z-[-1] h-38 md:h-48 bg-primary [clip-path:polygon(0_50%,100%_0,100%_100%,0_100%)]"
        />

        {/* Car image */}
        <Image
          src="/images/landing-page/car.png"
          alt="car-image"
          width={1020}
          height={1020}
          priority
          className="absolute bottom-8 right-0 z-10 w-2/3 md:w-1/2 object-contain"
        />

        
      </div>
    </section>
  )
}

export default HeroSection