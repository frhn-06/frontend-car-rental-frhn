import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { FieldGroup } from "@/components/ui/field"
import useCreateUnit from "./useCreateUnit"
import { Controller } from "react-hook-form"
import InputC from "@/components/customUi/InputC"
import InputSelectC from "@/components/customUi/InputSelectC/InputSelectC"
import InputImageC from "@/components/customUi/InputImageC"
import InputImagesC from "@/components/customUi/InputImagesC"
import { Spinner } from "@/components/ui/spinner"
import { useTranslations } from "next-intl"
import { useState } from "react"

type Props = {
  refetch: () => void;
}

const CreateUnit = (props: Props) => {
  const { 
    refetch,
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

    itemsSelectTransmission,
    itemsSelectCategory,
    itemsSelectFuelType,

    isPending,

    onCreate
  } = useCreateUnit(handleSuccessCreate)

  
  const t = useTranslations("Admin.UnitPage.Create")

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline">
        {t("trigger")}
      </Button>} />
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {t("title")}
          </DialogTitle>
          <DialogDescription>
            {t("description")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onCreate)}>
          <FieldGroup className="py-4">
              {errors.root && (
                <p className="text-sm text-red-500">
                  {errors.root.message}
                </p>
              )}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex flex-col gap-4">
                <Controller name="name" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("fields.name.label")} 
                    id={"name"} 
                    placeholder={t("fields.name.placeholder")}
                    required
                    isInvalid={errors?.name !== undefined}
                    errorMessage={errors?.name?.message}
                  />
                )}/>
                <Controller name="model" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("fields.model.label")} 
                    id={"model"} 
                    placeholder={t("fields.model.placeholder")}
                    required
                    isInvalid={errors?.model !== undefined}
                    errorMessage={errors?.model?.message}
                  />
                )}/>
                <Controller name="brand" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("fields.brand.label")} 
                    id={"brand"} 
                    placeholder={t("fields.brand.placeholder")}
                    required
                    isInvalid={errors?.brand !== undefined}
                    errorMessage={errors?.brand?.message}
                  />
                )}/>
                <Controller name="plat" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("fields.plat.label")} 
                    id={"plat"} 
                    placeholder={t("fields.plat.placeholder")}
                    required
                    isInvalid={errors?.plat !== undefined}
                    errorMessage={errors?.plat?.message}
                  />
                )}/>
                <Controller name="color" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("fields.color.label")} 
                    id={"color"} 
                    placeholder={t("fields.color.placeholder")}
                    required
                    isInvalid={errors?.color !== undefined}
                    errorMessage={errors?.color?.message}
                  />
                )}/>
                <Controller name="year" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    typeInput="number"
                    label={t("fields.year.label")} 
                    id={"year"} 
                    placeholder={t("fields.year.placeholder")}
                    required
                    isInvalid={errors?.year !== undefined}
                    errorMessage={errors?.year?.message}
                  />
                )}/>
                <Controller name="seatCapacity" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("fields.seatCapacity.label")}
                    id={"seatCapacity"} 
                    typeInput="number"
                    placeholder={t("fields.seatCapacity.placeholder")}
                    required
                    isInvalid={errors?.seatCapacity !== undefined}
                    errorMessage={errors?.seatCapacity?.message}
                  />
                )}/>
                <Controller name="dailyRate" control={control} render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("fields.dailyRate.label")}
                    id={"dailyRate"} 
                    typeInput="number"
                    placeholder={t("fields.dailyRate.placeholder")}
                    required
                    isInvalid={errors?.dailyRate !== undefined}
                    errorMessage={errors?.dailyRate?.message}
                  />
                )}/>
              </div>
              <div className="flex-1 flex flex-col gap-4">
                <Controller name="category" control={control} render={({field}) => (
                  <InputSelectC 
                    {...field}
                    items={itemsSelectCategory}
                    label={t("fields.category.label")}
                    id="category"
                    labelSelect="Category"
                    placeholder={t("fields.category.placeholder")}
                    required
                    isInvalid={errors?.category !== undefined}
                    errorMessage={errors?.category?.message}
                  />
                )} />
                <Controller name="transmission" control={control} render={({field}) => (
                  <InputSelectC 
                    {...field}
                    items={itemsSelectTransmission}
                    label={t("fields.transmission.label")}
                    id="transmission"
                    labelSelect="Transmission"
                    placeholder={t("fields.transmission.placeholder")}
                    required
                    isInvalid={errors?.transmission !== undefined}
                    errorMessage={errors?.transmission?.message}
                  />
                )} />
                <Controller name="fuelType" control={control} render={({field}) => (
                  <InputSelectC 
                    {...field}
                    items={itemsSelectFuelType}
                    label={t("fields.fuelType.label")}
                    id="fuelType"
                    labelSelect="FuelType"
                    placeholder={t("fields.fuelType.placeholder")}
                    required
                    isInvalid={errors?.fuelType !== undefined}
                    errorMessage={errors?.fuelType?.message}
                  />
                )} />
                <Controller name="image" control={control} render={({field}) => (
                  <InputImageC
                    {...field}
                    label={t("fields.image.label")}
                    id="image"
                    action={{
                      set: t("fields.image.action"),
                      change: t("fields.image.change")
                    }}
                    required
                    isInvalid={errors?.image !== undefined}
                    errorMessage={errors?.image?.message}
                  />
                )} />
                <Controller name="images" control={control} render={({field}) => (
                  <InputImagesC
                    {...field}
                    label={t("fields.images.label")}
                    id="images"
                    action={{
                      set: t("fields.images.action"),
                      change: t("fields.images.change")
                    }}
                    isInvalid={errors?.images !== undefined}
                    errorMessage={errors?.images?.message}
                  />
                )} />
              </div>
            </div>
          </FieldGroup>
          <DialogFooter>
            <DialogClose 
              render={
                <Button variant="outline" onClick={() => reset()}>
                  {t("cancel")}
                </Button>
              } 
            />
            <Button type="submit">
              {isPending ? <Spinner /> : t("save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreateUnit;