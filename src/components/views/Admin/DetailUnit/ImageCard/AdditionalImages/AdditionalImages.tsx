import Image from "next/image";
import { IUnit } from "@/types/unit";
import RemoveOneImage from "./RemoveOneImage";
import AddImages from "./AddImages";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslations } from "next-intl";


type Props = {
  data: IUnit;
  isRefetching: boolean;
  refetch: () => void;
  isLoading: boolean;
}

const AdditionalImages = (props: Props) => {
  const {
    data,
    isRefetching,
    refetch,
    isLoading
  } = props;

  const t = useTranslations("Admin.DetailUnitPage.ImageCard.Images.dialogAdd")

  const RenderLoading = () => (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      {Array.from({length: 3}).map((_, i) => (
        <Skeleton 
          key={i}
          className="h-24 rounded-sm"
        />
      ))}
    </div>
  )

  const RenderNotFound = () => (
    <div className="w-full h-24 flex items-center justify-center">
      <p className="text-muted-foreground italic"> 
        {t("noImages")}
      </p>
    </div>
  )

  return (
    isLoading || isRefetching ? (
      RenderLoading()
    ) : data?.images?.length < 1 ? (
      <div className="flex flex-col gap-3">
        {RenderNotFound()}
  
        <AddImages 
          id={data?.id} 
          refetch={refetch} 
        />
      </div>
    ) : (
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {data?.images?.map((image,i) => (
            <div key={i} className="relative">
              <Image 
                src={image} 
                alt={`image-${i}`} 
                width={300} 
                height={300} 
                className="w-full rounded-sm" 
              />

              <RemoveOneImage
                image={image}
                publicId={data?.imagesPublicId[i]}
                id={data?.id}
                refetch={refetch}
              />
            </div>
          ))}
        </div>

        <AddImages 
          id={data?.id} 
          refetch={refetch} 
        />
      </div>
    )
  )
}

export default AdditionalImages;