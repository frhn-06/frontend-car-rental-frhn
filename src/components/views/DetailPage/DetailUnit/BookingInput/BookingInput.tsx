"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Controller } from "react-hook-form";
import InputSelectDateC from "@/components/customUi/InputSelectDateC";
import InputSelectTimeC from "@/components/customUi/InputSelectTimeC";
import { IUnit } from "@/types/unit";
import { convertDiscount, convertIDR } from "@/utils/convert";
import { Spinner } from "@/components/ui/spinner";
import { useTranslations } from "next-intl";
import DialogBooking from "./DialogBooking";
import useBookingInput from "./useBookingInput";

type Props = {
  locale: "id" | "en";
  data: IUnit
}


const BookingInput = (props: Props) => {
  const {
    locale,
    data
  } = props;

  const [openOrderDialog, setOpenOrderDialog] = useState(false)

  const {
    controlAvailableChecking,
    handleSubmitAvailableChecking,
    errorsAvailableChecking,

    isPendingAvailableChecking,
    
    onChecking,

    dataDialogBooking,
    setDataDialogBooking

  } = useBookingInput(data?.id, () => {setOpenOrderDialog(true)})

  const [openStartDateInput, setOpeStartDateInput] = useState(false)
  const [openEndDateInput, setOpeEndDateInput] = useState(false)


  const t = useTranslations("DetailUnitPage.BookingCard.CheckingUnit")

  return (
    <Card>
      <CardContent>
        <div className="py-6">
          <div className="flex justify-between items-end">
            <div>
              <div className="flex items-end gap-2 flex-wrap">
                <h1 className="text-2xl md:text-3xl text-foreground font-bold">
                  Rp. {convertIDR(convertDiscount(Number(data.dailyRate), data.discount))}
                </h1>
                {data.discount > 0 && (
                  <h3 className="md:text-lg text-foreground font-medium line-through">
                    Rp. {convertIDR(convertDiscount(Number(data.dailyRate), data.discount))}
                  </h3>
                )}
              </div>
              <p className="text-muted-foreground font-semibold">
                {locale === "id" ? "/Perhari" : "/Perday"}
              </p>
            </div>
          </div>


          <form onSubmit={handleSubmitAvailableChecking(onChecking)}>
            <div className="mt-12 flex flex-col gap-4">
              <div className="w-full flex gap-4 flex-row">
                <Controller control={controlAvailableChecking} name="startDate" render={({field}) => (
                  <InputSelectDateC
                    {...field}
                    label={t("fields.startDate.label")}  
                    open={openStartDateInput}  
                    setOpen={setOpeStartDateInput}
                    isError={errorsAvailableChecking?.startDate !== undefined}
                    errorMessage={String(errorsAvailableChecking?.startDate?.message)}
                  />
                )}/>

                <Controller control={controlAvailableChecking} name="startTime" render={({field}) => (
                  <InputSelectTimeC 
                    {...field}
                    label={t("fields.startTime.label")}
                    isError={errorsAvailableChecking?.startTime !== undefined}
                    errorMessage={String(errorsAvailableChecking?.startTime?.message)}
                  />
                )} />
              </div>

              <div className="w-full flex gap-4 flex-row">
                <Controller control={controlAvailableChecking} name="endDate" render={({field}) => (
                  <InputSelectDateC
                    {...field}
                    label={t("fields.endDate.label")}  
                    open={openEndDateInput}  
                    setOpen={setOpeEndDateInput}
                    isError={errorsAvailableChecking?.endDate !== undefined}
                    errorMessage={String(errorsAvailableChecking?.endDate?.message)}
                  />
                )}/>

                <Controller control={controlAvailableChecking} name="endTime" render={({field}) => (
                  <InputSelectTimeC 
                    {...field}
                    label={t("fields.endTime.label")}
                    isError={errorsAvailableChecking?.endTime !== undefined}
                    errorMessage={String(errorsAvailableChecking?.endTime?.message)}
                  />
                )} />
              </div>

              {errorsAvailableChecking?.root && (
                <p className="text-sm text-destructive ">
                  {errorsAvailableChecking.root.message}
                </p>
              )}

              <Button 
                type="submit"
                disabled={isPendingAvailableChecking}  
              >
                {isPendingAvailableChecking ? <Spinner /> : t("check")}
              </Button>

            </div>
          </form>
        </div>

        <DialogBooking
          open={openOrderDialog}
          onOpen={setOpenOrderDialog}
          dataDialog={dataDialogBooking}
          setDataDialog={setDataDialogBooking}
          unit={data}
        />
      </CardContent>
    </Card>
  )
}

export default BookingInput