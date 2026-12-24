import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import React, { SetStateAction, useEffect, useState } from "react";
import useDialogOrder from "./useDialogBooking";
import { IUnit } from "@/types/unit";
import { convertFormatDate3, convertIDR, convertStringToDate } from "@/utils/convert";
import InputSelectC from "@/components/customUi/InputSelectC";
import { Controller } from "react-hook-form";
import { Spinner } from "@/components/ui/spinner";
import { useTranslations } from "next-intl";
import { IDataDialog } from "@/types/booking";
import { countTotalDailyRatePerPeriode, countTotalDailyRatePerPEriodeDp } from "@/utils/booking";

type Props = {
  dataDialog: IDataDialog | undefined
  setDataDialog: React.Dispatch<SetStateAction<IDataDialog | undefined>>
  open: boolean;
  onOpen: React.Dispatch<SetStateAction<boolean>>
  unit: IUnit;
}

const DialogBooking = (props: Props) => {
  const {
    dataDialog,
    open,
    onOpen,
    unit,
  } = props


  const {
    controlBooking,
    handleSubmitBooking,
    errorsBooking,
    resetBooking,
    
    isPendingBooking,
    
    onBooking,
    
    selectItemsPayment,

    dataSetting,
  } = useDialogOrder(() => {onOpen(false)})

  useEffect(() => {
    if(dataDialog) resetBooking(dataDialog)
  },[dataDialog])


  const t = useTranslations("DetailUnitPage.BookingCard.DialogBooking")
  
  const [showInfoDp, setShowInfoDp] = useState(false)

  const totalDaily = countTotalDailyRatePerPeriode(Number(unit?.dailyRate), new Date(dataDialog?.startAt as string), new Date(dataDialog?.endAt as string))

  const startAllShort = convertFormatDate3(convertStringToDate(`${dataDialog?.startAt}`)) + " WIB"
  const endAllShort = convertFormatDate3(convertStringToDate(`${dataDialog?.endAt}`)) + " WIB"

  return (
    <Dialog open={open} onOpenChange={(open) => {
      if(!open) {
        resetBooking();
        setShowInfoDp(false)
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
                {t("priceInfo.period")}: {startAllShort} - {endAllShort}  
              </li>
              <li className="list-disc list-inside text-foreground text-sm md:text-base">
                <b>{t("priceInfo.total")}: Rp. {convertIDR(totalDaily)}</b>  
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmitBooking(onBooking)}>
            <div className="mt-6">
              {errorsBooking.root?.message && (
                <p className="text-sm text-destructive mb-3">
                  {errorsBooking.root.message}
                </p>
              )}
              <Controller control={controlBooking} name="paymentType" render={({field}) => (
                <InputSelectC 
                  {...field}
                  items={selectItemsPayment}
                  label={t("Booking.fields.paymentType.label")}
                  id="paymentType"
                  labelSelect="PaymentType"
                  placeholder={t("Booking.fields.paymentType.placeholder")}
                  required
                  isInvalid={errorsBooking?.paymentType !== undefined}
                  errorMessage={errorsBooking?.paymentType?.message}
                  onChange={(value) => {
                    field.onChange(value);
                    if(value === "DOWN_PAYMENT") {
                      setShowInfoDp(true)
                    } else {
                      setShowInfoDp(false)
                    }
                  }}
                />
              )} />

              {showInfoDp && (
                <p className="mt-3 text-foreground text-sxs md:text-sm font-medium">
                  DP {dataSetting?.dpPercentage}% (Rp. {convertIDR(countTotalDailyRatePerPEriodeDp(totalDaily, dataSetting?.dpPercentage))})
                </p>
              )}
            </div>

            <Button 
              type="submit"
              disabled={isPendingBooking}
              className="w-full mt-6"
            >
              {isPendingBooking ? <Spinner /> : t("Booking.booking")}
            </Button>
          </form>
        </div>

        <DialogFooter>
          <DialogClose 
            render={
              <Button 
                variant="outline"
                disabled={isPendingBooking}
                className="w-full"
                onClick={() => {
                  resetBooking()
                  setShowInfoDp(false)
                }}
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

export default DialogBooking