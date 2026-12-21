import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import React, { SetStateAction, useEffect } from "react";
import useDialogOrder from "./useDialogOrder";
import { IDataDialog } from "@/types/order";
import { IUnit } from "@/types/unit";
import { convertDiscount, convertIDR, convertStringToDate, convertToLocaleDateFull } from "@/utils/convert";
import InputSelectC from "@/components/customUi/InputSelectC";
import { Controller } from "react-hook-form";
import { Spinner } from "@/components/ui/spinner";
import { useTranslations } from "next-intl";

type Props = {
  dataDialog: IDataDialog | undefined
  setDataDialog: React.Dispatch<SetStateAction<IDataDialog | undefined>>
  open: boolean;
  onOpen: React.Dispatch<SetStateAction<boolean>>
  unit: IUnit;
}

const DialogOrder = (props: Props) => {
  const {
    dataDialog,
    open,
    onOpen,
    unit,
  } = props


  const {
    controlOrder,
    handleSubmitOrder,
    errorsOrder,
    resetOrder,
    
    isPendingOrder,
    
    onOrder,
    
    selectItemsPayment
  } = useDialogOrder(() => {onOpen(false)})

  useEffect(() => {
    if(dataDialog) resetOrder(dataDialog)
  },[dataDialog])

  

  const t = useTranslations("DetailUnitPage.OrderCard.DialogOrder")
  

  return (
    <Dialog open={open} onOpenChange={(open) => {
      if(!open) {
        resetOrder();
      }
      onOpen(open)
    }}>
      
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {t("title")}
          </DialogTitle>
        </DialogHeader>

        <div>
          <div className="flex flex-col gap-1">
            <p className="text-foreground text-sm md:text-base">
              {t("description1", {
                name: unit.name,
                startAt: convertToLocaleDateFull(convertStringToDate(`${dataDialog?.startAt}`)) + " WIB",
                endAt: convertToLocaleDateFull(convertStringToDate(`${dataDialog?.endAt}`)) + " WIB"
              })}
            </p>
            <p className="text-foreground text-sm md:text-base">
              {t("description2")}
            </p>
            <p className="text-foreground text-sm md:text-base">
              {t("priceInfo.title")}:
            </p>
            <ul>
              <li className="list-disc list-inside text-foreground text-sm md:text-base">
                {t("priceInfo.normalPrice")}: Rp. {convertIDR(Number(unit.dailyRate))}
              </li>
              <li className="list-disc list-inside text-foreground text-sm md:text-base">
                {t("priceInfo.discountPrice")}: {unit.discount > 0 ? `${unit.discount}%` : "-"}
              </li>
              <li className="list-disc list-inside text-foreground text-sm md:text-base">
                {t("priceInfo.fixPrice")}: Rp. {convertIDR(convertDiscount(Number(unit.dailyRate), unit.discount))}      
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmitOrder(onOrder)}>
            <div className="mt-6">
              <Controller control={controlOrder} name="paymentType" render={({field}) => (
                <InputSelectC 
                  {...field}
                  items={selectItemsPayment}
                  label={t("Order.fields.paymentType.label")}
                  id="paymentType"
                  labelSelect="PaymentType"
                  placeholder={t("Order.fields.paymentType.placeholder")}
                  required
                  isInvalid={errorsOrder?.paymentType !== undefined}
                  errorMessage={errorsOrder?.paymentType?.message}
                />
              )} />
            </div>

            <Button 
              type="submit"
              disabled={isPendingOrder}
              className="w-full mt-6"
            >
              {isPendingOrder ? <Spinner /> : t("Order.order")}
            </Button>
          </form>
        </div>

        <DialogFooter>
          <DialogClose 
            render={
              <Button 
                variant="outline"
                disabled={isPendingOrder}
                className="w-full"
              >
                {t("cancel")}
              </Button>
            } 
          /> 
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DialogOrder