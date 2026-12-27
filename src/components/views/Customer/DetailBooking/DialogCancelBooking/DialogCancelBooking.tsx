import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { IBooking } from "@/types/booking"
import { useEffect, useState } from "react";
import useDialogCancelBooking from "./useDialogCancelBooking";
import { Spinner } from "@/components/ui/spinner";
import AlertC from "@/components/customUi/AlertC";
import { useTranslations } from "next-intl";

type Props = {
  data: IBooking
  refetch: () => void
}
const DialogCancelBooking = (props: Props) => {
  const {
    data,
    refetch
  } = props;

  const [open, setOpen] = useState(false)

  const {
    isPending,
    isError,
    isSuccess,
    error,

    onCancel
  } = useDialogCancelBooking(data.id, () => setOpen(false))

  useEffect(() => {
    if(isSuccess) {
      refetch();
    }
  },[isSuccess])

  const t = useTranslations("Customer.DetailBookingPage.DialogCancelBooking")

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button
            variant="outline"
            className="text-destructive hover:text-destructive"
          >
            {t("trigger")}
          </Button>
        } 
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {t("title")}
          </DialogTitle>
          <DialogDescription>
            {data?.unit?.name}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col gap-2">
          {isError && (
            <AlertC 
              text={String(error?.message)}
              type="error"
              size="small"
            />
          )}

          <p className="text-foreground">
            {t("description")}
          </p>
        </div>

        <DialogFooter>
          <Button 
            type="submit"
            className="bg-red-500 hover:bg-red-400"
            disabled={isPending}
            onClick={onCancel}
          >
            {isPending ? <Spinner /> : t("cancelButton")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DialogCancelBooking