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

import { useEffect, useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { IStaff } from "@/types/staff";
import useActivateStaff from "./useActivateStaff";
import { useTranslations } from "next-intl";


type Props = {
  staff: IStaff;
  refetch: () => void;
}

const ActivateStaff = (props: Props) => {
  const {
    staff,
    refetch
  } = props;

  const [open, setOpen] = useState(false);

  const {
    isPending,
    isSuccess,
    isError,
    error,

    onActivateStaff
  } = useActivateStaff(String(staff?.id), () => setOpen(false))


  const t = useTranslations("Admin.NonActiveStaffPage.List.actions.dialogActivate")

  useEffect(() => {
    if(isSuccess) {
      refetch();
    }
  },[isSuccess])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
          render={
            <Button
              className="bg-green-500 text-white px-2 py-1 rounded-lg hover:bg-green-600 active:scale-95 transition-transform duration-200"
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
            {staff?.name}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          {isError && (
            <p className="text-sm text-red-500">
              {error?.message}
            </p>
          )}

          <p className="text-foreground">
            {t("description")}
          </p>
        </div>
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
            className="bg-green-600 hover:bg-green-500"
            disabled={isPending}
            onClick={onActivateStaff}
          >
            {isPending ? <Spinner /> : t("save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ActivateStaff;