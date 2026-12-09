"use client"

import { IUnit } from "@/types/unit";
import useDeleteUnit from "./useDeleteUnit";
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
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useTranslations } from "next-intl";

type Props = {
  unit: IUnit;
  refetch: () => void
}

const DeleteUnit = (props: Props) => {
  const {
    unit,
    refetch
  } = props;

  const [open, setOpen] = useState(false)

  const {
    isPending,
    isError,
    isSuccess,
    error,

    onDelete
  } = useDeleteUnit(String(unit?.id), () => setOpen(false));

  const t = useTranslations("Admin.UnitPage.List.actions.dialogDelete")


  useEffect(() => {
    if(isSuccess) refetch();
  }, [isSuccess])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <button className="bg-red-500 text-white px-2 py-1 rounded-lg hover:bg-red-600 active:scale-95 transition-transform duration-200">
            {t("trigger")}
          </button>
        } 
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {t("title")}
          </DialogTitle>
          <DialogDescription>
            {unit?.name}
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
            className="bg-red-500 hover:bg-red-400"
            disabled={isPending}
            onClick={onDelete}
          >
            {isPending ? <Spinner /> : t("delete")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}


export default DeleteUnit