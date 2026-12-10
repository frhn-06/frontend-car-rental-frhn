import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogClose, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { Trash } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import useRemoveOneImage from "./useRemoveOneImage";
import { Spinner } from "@/components/ui/spinner";
import { useTranslations } from "next-intl";


type Props = {
  image: string;
  publicId: string;
  id: number;
  refetch: () => void;
}

const RemoveOneImage = (props: Props) => {
  const {
    image,
    publicId,
    id,
    refetch
  } = props;

  const [open, setOpen] = useState(false);

  const {
    isPendingRemoveImage,
    isSuccessRemoveImage,
    isErrorRemoveImage,
    errorRemoveImage,

    onRemoveImage
  } = useRemoveOneImage(String(id), publicId, () => setOpen(false))


  const t = useTranslations("Admin.DetailUnitPage.ImageCard.Images.dialogDeleteOne")

  useEffect(() => {
    if(isSuccessRemoveImage) {
      refetch();
    }
  },[isSuccessRemoveImage])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
          render={
          <Button 
            variant="outline"
            className="absolute top-1 right-1 bg-transparent rounded-full active:scale-75"
          >
            <Trash />
          </Button>
          } 
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {t("title")}
          </DialogTitle>
          <DialogDescription>
            {t("description")}
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-sm">
              <Image src={image} alt="removed-image" width={400} height={400} className="w-full" />
            </div>
          </div>
          {isErrorRemoveImage && (
            <p className="text-red-500 text-sm">
              {errorRemoveImage?.message}
            </p>
          )}
        </FieldGroup>
        <DialogFooter>
          <DialogClose 
            render={
              <Button variant="outline">
                {t("cancel")}
              </Button>
            } 
          />
          <Button 
            type="submit"
            className="bg-red-500 hover:bg-red-400"
            disabled={isPendingRemoveImage}
            onClick={onRemoveImage}
          >
            {isPendingRemoveImage ? <Spinner /> : t("delete")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default RemoveOneImage;