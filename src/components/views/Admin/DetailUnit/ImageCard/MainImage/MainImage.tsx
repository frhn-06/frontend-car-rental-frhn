"use client"
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import Image from "next/image";
import useMainImage from "./useMainImage";
import { IUnit } from "@/types/unit";
import { Controller } from "react-hook-form";
import InputImageC from "@/components/customUi/InputImageC";
import { Spinner } from "@/components/ui/spinner";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Pen } from "lucide-react";
import { useTranslations } from "next-intl";

type Props = {
  data: IUnit;
  refetch: () => void;
  isRefetching: boolean;
  isLoading: boolean;
}

const MainImage = (props: Props) => {
  const {
    data,
    refetch,
    isRefetching,
    isLoading
  } = props;

  const [open, setOpen] = useState(false);

  const {
    controlMainImage,
    handleSubmitMainImage,
    errorMainImage,
    resetMainImage,
    
    isPendingMainImage,
    isSuccessMainImage,

    onUpdateMainImage
  } = useMainImage(String(data?.id), () => setOpen(false))

  const t = useTranslations("Admin.DetailUnitPage.ImageCard.Image.dialogEdit")

  useEffect(() => {
    if(isSuccessMainImage) {
      refetch();
    }
  },[isSuccessMainImage])


  const RenderLoading = () => (
    <div className="w-full max-w-80 aspect-square">
      <Skeleton className="w-full h-full rounded-sm"/>
    </div>
  )
  
  return (
    isLoading || isRefetching ? (
      RenderLoading()
    ) : (
      <div className="flex flex-col gap-3">
        <div className="w-full max-w-80">
          <Image src={String(data?.image)} alt="main-image" width={300} height={300} className="w-full rounded-sm" />
        </div>



        {/* dialog */}
        <Dialog
          open={open}
          onOpenChange={(value) => {
            setOpen(value);

            if (!value) {
              resetMainImage();
            }
          }}
        >        
          <DialogTrigger render={
            <Button  
              className="bg-primary w-fit text-primary-foreground hover:bg-blue-700 hover:text-primary-foreground" 
              variant="outline"
            >
              <span>{t("trigger")}</span> <Pen />
            </Button>} 
          />
          <DialogContent className="sm:max-w-sm">
            <form onSubmit={handleSubmitMainImage(onUpdateMainImage)}>
              <div className="pb-4 flex flex-col">
                <Controller name="image" control={controlMainImage} render={({field}) => (
                  <InputImageC 
                    {...field}             
                    label="Foto" 
                    id="image" 
                    required
                    className="w-full"
                    isInvalid={errorMainImage?.image !== undefined}
                    errorMessage={errorMainImage?.image?.message}
                  />
                )} />

                {errorMainImage?.root && (
                  <p className="text-sm text-red-500">
                    {errorMainImage?.root?.message}
                  </p>
                )}
              </div>

              <DialogFooter>
                <DialogClose 
                  onClick={() => resetMainImage()}
                  render={
                    <Button variant="outline">
                      {t("cancel")}
                    </Button>
                  } 
                  disabled={isPendingMainImage}
                />
                <Button type="submit" disabled={isLoading || isRefetching || isPendingMainImage}>
                  {isPendingMainImage ? <Spinner /> : t("save")}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    )
  )
}

export default MainImage;