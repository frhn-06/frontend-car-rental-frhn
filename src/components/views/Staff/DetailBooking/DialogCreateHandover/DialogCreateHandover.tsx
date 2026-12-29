import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"
import { FieldGroup } from "@/components/ui/field"
import { Controller } from "react-hook-form"
import InputC from "@/components/customUi/InputC"
import { Spinner } from "@/components/ui/spinner"
import { useState } from "react"
import useDialogCreateHandover from "./useDialogHandover"
import { IBooking } from "@/types/booking"
import { CarFront } from "lucide-react"

type Props = {
  refetch: () => void;
  booking: IBooking;
  locale: "id" | "en"
}

const DialogCreateHandover = (props: Props) => {
  const { 
    refetch,
    booking,
    locale
  } = props;

  const [open, setOpen] = useState(false);

  const handleSuccessCreate = () => {
    setOpen(false);
    refetch();
  }

  const {
    control,
    handleSubmit,
    errors,
    reset,

    isPending,

    onCreateHandover
  } = useDialogCreateHandover(booking.bookingCode, handleSuccessCreate)

  
  return (
    <Dialog 
      open={open} 
      onOpenChange={(open) => {
        if(!open) reset()
        setOpen(open)
      }}
    >
      <DialogTrigger 
        render={
          <Button className="bg-primary py-2 w-full">
            <CarFront /> 
            <span>
              {locale === "id" ? "Serahkan Kendaraan" : "Hand Over Vehicle"}
            </span>
          </Button>
        } 
      />
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {locale === "id" ? "Data Pengambil Kendaraan" : "Vehicle Pickup Information"}
          </DialogTitle>
          <DialogDescription>
            {locale === "id" ? "Masukkan identitas orang yang mengambil kendaraan saat serah terima." : 
            "Enter the identity details of the person collecting the vehicle."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onCreateHandover)}>
          <FieldGroup className="py-4">
            {errors.root && (
              <p className="text-sm text-red-500">
                {errors.root.message}
              </p>
            )}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex flex-col gap-4">
                <Controller name="driverName" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    label={locale === "id" ? "Nama Pengambil" : "Pickup Person's Name"} 
                    id={"driverName"} 
                    placeholder={locale === "id" ? "Masukkan nama lengkap" : "Enter full name"}
                    required
                    isInvalid={errors?.driverName !== undefined}
                    errorMessage={errors?.driverName?.message}
                  />
                )}/>

                <Controller name="driverNik" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    typeInput="number"
                    label={locale === "id" ? "NIK" : "National ID Number"} 
                    id={"driverNik"} 
                    placeholder={locale === "id" ? "Masukkan 16 digit NIK" : "Enter 16-digit national ID number"}
                    required
                    isInvalid={errors?.driverNik !== undefined}
                    errorMessage={errors?.driverNik?.message}
                  />
                )}/>           
            
                <Controller name="driverSimNumber" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    typeInput="number"
                    label={locale === "id" ? "Nomor SIM" : "Driver's License Number"} 
                    id={"driverSimNumber"} 
                    placeholder={locale === "id" ? "Masukkan nomor SIM jika ada" : "Enter driver's license number if available"}
                    isInvalid={errors?.driverSimNumber !== undefined}
                    errorMessage={errors?.driverSimNumber?.message}
                  />
                )}/>     
              </div>
            </div>
          </FieldGroup>
          <DialogFooter>
            <DialogClose 
              render={
                <Button variant="outline" onClick={() => reset()}>
                  {locale === "id" ? "Batal" : "Cancel"}
                </Button>
              } 
            />
            <Button type="submit">
              {isPending ? <Spinner /> : locale === "id" ? "Serahkan Kendaraan" : "Hand Over Vehicle"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default DialogCreateHandover;