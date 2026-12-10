"use client"
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import useUnavailableUnit from "./useUnavailableUnit";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import CardUnits from "./CardUnits";
import { useTranslations } from "next-intl";

type Props = {
  locale: "id" | "en"
}

const UnavailableUnit = (props: Props) => {
  const {
    locale
  } = props;

  const {
    data,
    isLoading,
    refetch,
    isRefetching,
    error,
    isError,

    page,
    limit,
    setQuery,

    handleSelectLimit,
    handleSelectPagination
  } = useUnavailableUnit()

  useEffect(() => {
    setQuery();
  }, [page, limit]);

  
  const t = useTranslations("Admin.UnavailableUnitPage.Card");


  const RenderCaption = () => {
    switch (locale) {
      case "id":
        return `Menampilkan ${data?.pagination?.limit} dari ${data?.data?.length}, halaman ${page} dari ${data?.pagination?.totalPage}`;
      case "en":
        return `Showing ${data?.pagination?.limit} of ${data?.data?.length}, page ${page} of ${data?.pagination?.totalPage}`;
      default:
        return "";
    }
  }


  const RenderError = () => {
    return (
      <div className="px-4 py-6 flex items-center justify-center">
        <h1 className="text-red-500 font-bold text-xl">
          {error?.message}
        </h1>
      </div>
    )
  }


  const RenderLoading = () => {
    return (
      <Card className="w-full">
        <CardHeader>
          <div className="flex justify-between">
            <Skeleton className="h-8 w-36" />
            <Skeleton className="h-4 w-10" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            {Array.from({length: 3}).map((_, i) => (
              <div key={i} className="flex gap-4 justify-between flex-wrap">
                <div className="flex gap-4 w-[85%]">
                  <Skeleton className="aspect-square w-18 h-18 rounded-sm" />
                  <div className="flex flex-col gap-2">
                    <Skeleton className="w-44 h-6 rounded-sm" />
                    <Skeleton className="w-36 h-4 rounded-sm" />
                    <Skeleton className="w-22 h-4 rounded-sm" />
                  </div>
                </div>
                <div>
                  <Skeleton className="rounded-lg w-18 h-8" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    isError ? (
      RenderError()
    ) : isLoading || isRefetching ? (
      RenderLoading()
    ) : (
      <CardUnits
        locale={locale}

        data={data?.data}

        title={t("title")}
      
        isTotal
        total={data?.pagination?.total}

        isCaption
        caption={RenderCaption()}

        refetch={refetch}

        isSelectLimit
        limit={data?.pagination?.limit}
        onSelectLimit={handleSelectLimit}
        
        isPagination
        page={page}
        totalPage={data?.pagination?.totalPage}
        onSelectPagination={handleSelectPagination}
      />
    ) 
  )
}

export default UnavailableUnit;