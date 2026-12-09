"use client"

import { Card, CardContent } from "@/components/ui/card"
import { IUnit } from "@/types/unit"
import MainImage from "./MainImage"
import AdditionalImages from "./AdditionalImages"

type Props = {
  data: IUnit;
  refetch: () => void;
  isRefetching: boolean;
  isLoading: boolean;
}
const ImageCard = (props: Props) => {
  const {
    data,
    refetch,
    isRefetching,
    isLoading
  } = props;



  return (
    <Card>
      <CardContent>              
        <div className="flex flex-col gap-6">
          <MainImage 
            data={data}
            refetch={refetch}
            isRefetching={isRefetching}
            isLoading={isLoading}
          />

          <AdditionalImages 
            data={data}
            refetch={refetch}
            isRefetching={isRefetching}
            isLoading={isLoading}
          />
        </div>
      </CardContent>
    </Card>
  )
}

export default ImageCard;