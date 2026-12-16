"use client"
import { Link } from "@/i18n/navigation"
import Image from "next/image"
import SearchUnit from "./SearchUnit"
import { useTranslations } from "next-intl"


const PromotionSection = () => {


  const t = useTranslations("HomePage.PromotionSection.Content")

  return (
    <section className="w-full bg-white">
      <div className="relative w-full max-w-6xl px-4 pt-32 pb-18 mx-auto">

        <div className="relative w-full max-w-4xl mx-auto rounded-xl overflow-hidden">
          <Image
            src="/images/landing-page/promotion.png"
            alt="car-promotion"
            width={1020}
            height={1020}
            priority
            className="w-full"
          />

          <Link href={"/units"} className="block absolute inset-0 bg-foreground/40" />

          <div className="absolute inset-0 flex flex-col justify-center p-4">
            <h2 className="text-2xl md:text-4xl w-2/3 text-white font-bold">
              {t("title")}
            </h2>
            <p className="text-gray-200 mt-2 md:mt-4">
              {t("description")}
            </p>
            <Link href="/discount-units" className="mt-3 md:mt-6 w-fit px-3 py-2 rounded-lg bg-primary text-white">
              {t("linkToExplore")}
            </Link>
          </div>
        </div>

        <SearchUnit />
      </div>
    </section>

  )
}

export default PromotionSection