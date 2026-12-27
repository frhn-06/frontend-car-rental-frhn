import { Link } from "@/i18n/navigation"
import { IUnit } from "@/types/unit"
import { convertIDR } from "@/utils/convert"
import { useTranslations } from "next-intl"
import Image from "next/image"

type Props = {
  data: IUnit[] | []
}

const DiscountUnitsSection = (props: Props) => {
  const {
    data
  } = props

  const t = useTranslations("HomePage.DiscountUnitSection")

  return (
    <section className="w-full bg-white">
      <div className="py-18 w-full max-w-6xl mx-auto">
        <div className="flex flex-col gap-10 p-4">
          <div className="flex flex-col md:flex-row gap-2 justify-between md:items-end">
            <h1 className="text-lg md:text-2xl text-foreground font-bold">
              {t("title")}
            </h1>

            <Link href={""} className="text-sm md:text-base text-muted-foreground hover:underline hover:underline-offset-2">
              {t("linkMore")}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {data.map((unit, i) => (
              <Link 
                key={i}
                href={`/unit/${unit.slug}`} 
                className="min-h-48 rounded-2xl shadow-[0_0_4px_2px_rgba(0,0,0,0.1)] cursor-pointer"
              >
                <div className="flex flex-col">
                  <Image 
                    src={`${unit.image}`} 
                    alt={`image-unit-${unit.id}`} 
                    width={200} 
                    height={200} 
                    className="w-full aspect-video object-center object-cover rounded-sm" 
                  />

                  <div className="p-4">
                    <h3 className="font-medium md:text-lg text-foreground mb-2">
                      {unit.name}
                    </h3>
                    <div className="flex justify-between items-end">                    
                      <div className="flex gap-1 items-end">
                        <h4 className="text-lg md:text-2xl font-bold text-foreground">
                          {convertIDR(Number(unit.dailyRate) * (100 - unit.discount) / 100)}
                        </h4>

                        <p className="text-sm text-muted-foreground">
                          {t("perday")}
                        </p>
                      </div>

                      <h4 className="text-sm md:text-base font-bold text-muted-foreground">
                        {convertIDR(Number(unit.dailyRate))}
                      </h4>
                    </div>
                  </div>
                </div>
                
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default DiscountUnitsSection