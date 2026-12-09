"use client"
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from "@/components/ui/breadcrumb"
import useDetailUnit from "./useDetailUnit"
import InfoCard from "./InfoCard"
import ImageCard from "./ImageCard"
import SettingCard from "./SettingCard"
import { useTranslations } from "next-intl"

type Props = {
  locale: "id" | "en"
}
const DetailUnit = (props: Props) => {
  const {
    locale
  } = props;

  const {
    data,
    isLoading,
    refetch,
    isRefetching,
    error,
    isError
  } = useDetailUnit();


  const t = useTranslations("DetailUnitPage");


  const RenderBreadcrumb = () => (
    <Breadcrumb className="mb-4">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/admin/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/admin/unit">
            {t("breadcrumbs.units")}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>
            {t("breadcrumbs.unit")}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )


  const RenderError = () => (
    <div className="w-full h-24 flex items-center justify-center">
      <p>
        {error?.message}
      </p>
    </div>
  )

  return (
    isError ? RenderError()
      :
    <div>
      {RenderBreadcrumb()}

      <div className="flex flex-col gap-4 lg:flex-row mb-8">
        <div className="w-full max-w-2xl">
          <InfoCard 
            data={data} 
            refetch={refetch}
            isRefetching={isRefetching}
            isLoading={isLoading}
          />

          {/* <div className="h-1000 bg-purple-400">

          </div> */}
        </div>

        <div className="w-full max-w-lg">
          <ImageCard 
            data={data} 
            refetch={refetch}
            isRefetching={isRefetching}
            isLoading={isLoading}
          />
         
        </div>
      </div>

      <SettingCard 
        data={data}
        refetch={refetch}
        isRefetching={isRefetching}
        isLoading={isLoading}
      />
    </div>
  )
}

export default DetailUnit