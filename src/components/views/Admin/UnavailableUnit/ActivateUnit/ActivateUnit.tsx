"use client"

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
import useActivate from "./useActivateUnit";
import { IUnit } from "@/types/unit";
import { useTranslations } from "next-intl";


type Props = {
  unit: IUnit;
  refetch: () => void;
}

const ActivateUnit = (props: Props) => {
  const {
    unit,
    refetch
  } = props;

  const [open, setOpen] = useState(false);

  const {
    isPendingActivateUnit,
    isSuccessActivateUnit,
    isErrorActivateUnit,
    errorActivateUnit,

    onActivateUnit
  } = useActivate(String(unit?.id), () => setOpen(false))


  const t = useTranslations("Admin.UnavailableUnitPage.Card.dialogActivate")

  useEffect(() => {
    if(isSuccessActivateUnit) {
      refetch();
    }
  },[isSuccessActivateUnit])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button
            className="bg-green-600 hover:bg-green-500"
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
            {unit?.name}
          </DialogDescription>
        </DialogHeader>
       
        <div className="flex flex-col gap-2">
          {isErrorActivateUnit && (
            <p className="text-sm text-red-500">
              {errorActivateUnit?.message}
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
            disabled={isPendingActivateUnit}
            onClick={onActivateUnit}
          >
            {isPendingActivateUnit ? <Spinner /> : t("activate")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ActivateUnit;