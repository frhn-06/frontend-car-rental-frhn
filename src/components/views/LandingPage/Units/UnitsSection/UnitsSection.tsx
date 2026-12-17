"use client"

import { Link } from "@/i18n/navigation"
import { UnitTypes } from "@/localconfigs/unitconfig"
import { IUnit } from "@/types/unit"
import { cls } from "@/utils/cls"
import { Fuel, LineDotTopVertical, UserRound } from "lucide-react"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import useUnitSection from "./useUnitSection"
import SelectPaginationC from "@/components/customUi/SelectPaginationC"
import { convertFormatDate2, convertFormatTime, convertIDR } from "@/utils/convert"

type Props = {
  data: IUnit[];
  pagination: {total: number; limit: number; totalPage: number}
  locale: "id" | "en"
}
const UnitsSection = (props: Props) => {
  const {
    data,
    pagination,
    locale
  } = props

  const {
    handleSelectPagination,

    createCategoryUrl,

    handleRemoveFilter
  } = useUnitSection()

  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());

  const category = params.get("category")
  const page = params.get("page") ?? 1;
  const start = params.get("start")
  const end = params.get("end")





  const RenderLinksToAnCategory = () => (
    <div className="flex flex-wrap gap-4">
      <Link 
        href={createCategoryUrl()}
        scroll={false}
        className={cls(
          "flex items-center gap-2 text-white rounded-lg bg-primary px-3 py-1 text-xs", 
          {
            "text-primary bg-white border-2 border-primary font-semibold" : category === null
          }
        )}
      >
        {locale === "id" ? "SEMUA" : "ALL"}
      </Link>
      {UnitTypes.map((unit,i) => (
        <Link 
          key={i}
          href={createCategoryUrl(unit?.href)}
          scroll={false}
          className={cls(
            "flex items-center gap-2 text-white rounded-lg bg-primary px-3 py-1 text-xs",
            {
              "text-primary bg-white border-2 border-primary font-semibold" : category === unit.href
            }
          )}
        >
          <div className="w-6 h-6">
            {unit.icon}
          </div>
          {unit.text}
        </Link>
      ))}
    </div>
  )



  const RenderCategoryAndPeriodeInformation = () => (
    (start !== null || end !== null || category !== null) && (
      <div>
        <p className="text-sm md:text-base text-muted-foreground ">
          Menampilkan mobil sesuai kategori dan atau periode yang kamu pilih.
        </p>

        <div className="flex gap-3 mt-2">
          {category !== null && (
            <p className="rounded-xl px-2 py-0.6 bg-muted-foreground text-white text-sm">
              Category: <span>{category}</span>
            </p>
          )}
          {(start !== null && end !== null) && (
            <p className="rounded-xl px-2 py-0.6 bg-muted-foreground text-white text-sm">
              {convertFormatDate2(start)}, {convertFormatTime(start)} WIB - {convertFormatDate2(new Date(end))},  {convertFormatTime(end)} WIB
            </p>
          )}
        </div>
      </div>
    )
  )


  return(
    <section className="bg-white" id="unit-list">
      <div className="py-24 w-full max-w-6xl mx-auto">
        <div className="flex flex-col gap-10 p-4">
          <h1 className="text-2xl md:text-4xl text-foreground font-bold">
            Temukan promo rental mobil terbaik
          </h1>

          <div className="flex flex-col gap-4">
            {RenderLinksToAnCategory()}

            {RenderCategoryAndPeriodeInformation()}

            {(start !== null && end !== null) && (
              <button 
                className="w-fit px-4 py-1 rounded-lg bg-primary text-white font-medium border-2 border-primary text-center" 
                onClick={() => handleRemoveFilter(["start", "end"])}
              >
                Hilangkan semua periode
              </button>
            )}
          </div>


          {Number(pagination.totalPage) > 1 && (
            <SelectPaginationC
              currentPage={Number(page)}
              totalPage={Number(pagination.totalPage)}
              onSelectPagination={handleSelectPagination}
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {data.map((unit, i) => (
              <Link 
                key={i}
                href={""} 
                className="min-h-48 rounded-2xl shadow-[0_0_4px_2px_rgba(0,0,0,0.1)] cursor-pointer"
              >
                <div className="p-4 flex flex-col gap-4 border-b border-muted">
                  <h3 className="font-bold text-xl text-foreground">
                    {unit.name}
                  </h3>

                  <div className="flex gap-2">
                    <div className="flex-4 h-fit flex flex-wrap gap-1">
                      <div className="flex items-center text-xs gap-1 px-3 py-1 bg-gray-200 font-semibold text-foreground rounded-sm">
                        <UserRound className="h-4 w-4" />
                        <span>{unit.seatCapacity}</span>
                      </div>
                      <div className="flex items-center text-xs gap-1 px-3 py-1 bg-gray-200 font-semibold text-foreground rounded-sm">
                        <Fuel className="h-4 w-4" />
                        <span>{unit.fuelType}</span>
                      </div>
                      <div className="flex items-center text-xs gap-1 px-3 py-1 bg-gray-200 font-semibold text-foreground rounded-sm">
                        <LineDotTopVertical className="h-4 w-4" />
                        <span>{unit.transmission}</span>
                      </div>
                    </div>

                    <div className="flex-3">
                      <Image 
                        src={`${unit.image}`} 
                        alt={`image-unit-${unit.id}`} 
                        width={200} 
                        height={200} 
                        className="w-full aspect-video object-center object-cover rounded-sm" 
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-2">
                    {unit.discount > 0 && (
                      <span className="text-xs text-white px-2 py-0.75 rounded-full bg-primary">
                        Promo {unit.discount}%
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground">Mulai</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <h4 className="my-1 text-2xl md:text-3xl font-bold text-foreground">
                      Rp. {convertIDR(Number(unit.dailyRate) * (100 - unit.discount) / 100)}
                    </h4>

                    {unit.discount > 0 && (
                      <h4 className="my-1 text-sm md:text-base font-bold text-muted-foreground line-through">
                        {unit.dailyRate}
                      </h4>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    perhari
                  </p>
                </div>
              </Link>
            ))}
            
          </div>

          {Number(pagination.totalPage) > 1 && (
            <SelectPaginationC
              currentPage={Number(page)}
              totalPage={Number(pagination.totalPage)}
              onSelectPagination={handleSelectPagination}
            />
          )}
        </div>
      </div>
    </section>
  )
}           


export default UnitsSection