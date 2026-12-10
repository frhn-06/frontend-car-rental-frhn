"use client"
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from "@/components/ui/breadcrumb"

import useDetailActiveStaff from "./useDetailActiveStaff"
import InfoCard from "./InfoCard"
import { useTranslations } from "next-intl"

type Props = {
  locale: "id" | "en"
}
const DetailActiveStaff = (props: Props) => {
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
  } = useDetailActiveStaff();


  const t = useTranslations("Admin.DetailActiveStaffPage");


  const RenderBreadcrumb = () => (
    <Breadcrumb className="mb-4">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/admin/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/admin/active-staff">
            {t("breadcrumbs.staffs")}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>
            {t("breadcrumbs.staff")}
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
        </div>

        <div className="w-full max-w-lg">
         
         
        </div>
      </div>
    </div>
  )
}

export default DetailActiveStaff