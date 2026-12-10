import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import useAddImages from "./useAddImages";
import { Controller } from "react-hook-form";
import InputImagesC from "@/components/customUi/InputImagesC";
import { useTranslations } from "next-intl";


type Props = {
  id: number;
  refetch: () => void;
}

const AddImages = (props: Props) => {
  const {
    id,
    refetch
  } = props;

  const [open, setOpen] = useState(false);

  const {
    controlAddImages,
    handleSubmitAddImages,
    errorAddImages,
    resetAddImages,
    
    isPendingAddImages,
    isSuccessAddImages,
    isErrorAddImages,

    onAddImages
  } = useAddImages(String(id), () => setOpen(false))


  const t = useTranslations("Admin.DetailUnitPage.ImageCard.Images.dialogAdd")



  useEffect(() => {
    if(isSuccessAddImages) {
      refetch();
    }
  },[isSuccessAddImages])

  return (
    <Dialog open={open} onOpenChange={(value) => {
      setOpen(value);

      if(!value) resetAddImages();
    }}>
      <DialogTrigger 
        render={
          <Button 
            variant="outline"
            className="bg-primary w-fit text-primary-foreground hover:bg-blue-700 hover:text-primary-foreground" 
          >
            <span>{t("trigger")}</span> <Plus />
          </Button>
        } 
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {t("title")}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmitAddImages(onAddImages)}>
          <FieldGroup>
            <div className="pb-4 flex flex-col">
              {isErrorAddImages && (
                <p className="text-red-500 text-sm">
                  {errorAddImages?.root?.message}
                </p>
              )}

              <Controller control={controlAddImages} name="images" render={({field}) => (
                <InputImagesC 
                  {...field}
                  label="Foto"
                  id="images"
                  required
                  isInvalid={errorAddImages?.images !== undefined}
                /> 
              )} />
            </div>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">
              {t("cancel")}
            </Button>} />
            <Button 
              type="submit"
              className="bg-red-500"
              disabled={isPendingAddImages}
            >
              {isPendingAddImages ? <Spinner /> : t("save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
      
    </Dialog>
  )
}

export default AddImages;