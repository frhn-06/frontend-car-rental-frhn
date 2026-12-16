"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Search, X } from "lucide-react"
import useSearchUnit from "./useSearchUnit"
import { Link } from "@/i18n/navigation"
import { Skeleton } from "@/components/ui/skeleton"
import { IUnit } from "@/types/unit"
import Image from "next/image"
import { ChangeEvent, useEffect, useState } from "react"
import { useTranslations } from "next-intl"


const SearchUnit = () => {


  const {
    dataUnitsSearched,
    isLoadingUnitsSearched,
    isErrorUnitsSearched,
    errorUnitsSearched,

    searchParams,
    setFirstUrlRender,

    handleSearch,
    handleClearSearch
  } = useSearchUnit()

  const t = useTranslations("HomePage.PromotionSection.SearchCard")

  useEffect(() => {
    setFirstUrlRender()
  },[searchParams])


  const [inputSearch, setInputSearch] = useState<string | null>(null);


  const onSearch = (e: ChangeEvent<HTMLInputElement>) => {
    if(e.target.value) {
      handleSearch(e.target.value)
    } else {
      handleClearSearch()
    }
  }



  const RenderLoading = () => (
    <div className="absolute w-full max-w-xl top-full translate-y-4">
      <Card className="rounded-2xl bg-white p-2 sm:p-3 md:p-4">
        <CardContent className="p-0">
          <div className="flex flex-col gap-2">
            {Array.from({length: 2}).map((_,i) => (
              <div key={i} className="min-h-12 flex gap-2 p-1 items-center">
                <Skeleton className="h-12 aspect-square rounded-lg" />

                <div className="w-full">
                  <Skeleton className="h-6 w-full max-w-40" />
                  <Skeleton className="h-4 w-18 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const RenderNotFound = () => (
    <div className="h-12 flex items-center">
      <p className="italic text-muted-foreground tracking-wide">
        {t("notfound")}
      </p>
    </div>
  )

  const RenderError = (error: string) => (
    <div className="h-12 flex items-center">
      <p className="text-red-500 tracking-wide">
        {error}
      </p>
    </div>
  )


  return (
    <div className="absolute top-0 w-full max-w-5xl left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 rounded-full bg-background">
      <div className="relative">
        <Card className="rounded-full">
          <CardContent>
            <div className="relative">
              <input 
                type="text" 
                className="bg-white pl-9 pr-18 py-2 md:text-lg rounded-full w-full md:tracking-wide"
                placeholder={t("placeholder")}
                value={inputSearch ?? ""}
                onChange={(e) => {
                  setInputSearch(e.target.value)
                  onSearch(e)
                }}
              />

              <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
              
              {inputSearch ? (
                <div
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-2 hover:bg-muted active:scale-90 transition"
                  onClick={() => {
                    setInputSearch(null);
                    handleClearSearch()
                  }}
                >
                  <X />
                </div>
              ):(
                <div className="absolute top-1/2 right-2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full">
                  {t("search")}
                </div>
              )}
            </div>
          </CardContent>
        </Card>


        {isLoadingUnitsSearched ? (
          RenderLoading()
        ) : isErrorUnitsSearched ? (
          RenderError(errorUnitsSearched?.message as string)
        ) :
        dataUnitsSearched?.data && (
          <div className="absolute w-full max-w-xl top-full translate-y-4">
            <Card className="rounded-2xl bg-white p-2 sm:p-3 md:p-4">
              <CardContent className="p-0">
                <div className="flex flex-col gap-2">
                  {dataUnitsSearched?.data?.length < 1 ? (
                    RenderNotFound()
                  ) : 
                    dataUnitsSearched?.data?.map((data: IUnit) => (
                      <Link 
                        key={data.id} 
                        href={`unit/${data?.slug}`} 
                        className="rounded-lg overflow-hidden hover:bg-foreground/10 transition"
                      >
                        <div className="min-h-12 flex gap-2 p-1 items-center">
                          <div className="aspect-square h-12">
                            <Image 
                              src={`${data?.image}`} 
                              alt={`img-${data.id}`} 
                              width={200} 
                              height={200} 
                              className="w-full rounded-sm aspect-square object-center object-cover" 
                            />
                          </div>

                          <div>
                            <h3 className="text-foreground text-lg font-semibold line-clamp-1">
                              {data?.name}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {data?.fuelType} - {data?.transmission}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))
                  }
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}


export default SearchUnit