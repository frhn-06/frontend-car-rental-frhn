"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IUnit } from "@/types/unit"
import StatusUnit from "./StatusUnit";
import DiscountUnit from "./DiscountUnit";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslations } from "next-intl";

type Props = {
  data: IUnit;
  isLoading: boolean;
  isRefetching: boolean;
  refetch: () => void;
  
}
const SettingCard = (props: Props) => {
  const {
    data,
    isLoading,
    isRefetching,
    refetch
  } = props


  const t = useTranslations("Admin.DetailUnitPage.SettingCard");


  const RenderLoading = () => (
    <Card className="w-full">
      <CardHeader>
        <Skeleton className="h-8 w-36" />
        
      </CardHeader>
      <CardContent>
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 flex flex-col gap-2">
            <Skeleton className="h-8 w-42" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-6 w-1/3" />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <Skeleton className="h-8 w-42" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-6 w-1/3" />
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    isLoading || isRefetching ? (
      RenderLoading()
    ) : (
      <Card>
        <CardHeader>
          <CardTitle>
            {t("title")}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <StatusUnit
              data={data}
              refetch={refetch}
              isRefetching={isRefetching}
              isLoading={isLoading}
            />
          </div>
  
          <div className="flex-1">
            <DiscountUnit 
              data={data}
              refetch={refetch}
              isRefetching={isRefetching}
              isLoading={isLoading}
            />
          </div>
        </CardContent>
      </Card>
    )
  )
}

export default SettingCard;