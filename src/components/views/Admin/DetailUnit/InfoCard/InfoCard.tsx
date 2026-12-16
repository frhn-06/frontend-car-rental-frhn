"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { IUnit } from "@/types/unit"
import useInfoCard from "./useInfoCard";
import { useEffect } from "react";
import { Controller } from "react-hook-form";
import InputC from "@/components/customUi/InputC";
import InputSelectC from "@/components/customUi/InputSelectC";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { convertDiscount, convertIDR } from "@/utils/convert";
import { useTranslations } from "next-intl";

type Props = {
  data: IUnit;
  refetch: () => void;
  isRefetching: boolean;
  isLoading: boolean;
}
const InfoCard = (props: Props) => {
  const {
    data,
    refetch,
    isRefetching,
    isLoading
  } = props;

  const {
    control,
    handleSubmit,
    errors,
    reset,

    itemsSelectTransmission,
    itemsSelectCategory,
    itemsSelectFuelType,

    isPending,
    isSuccess,

    onUpdateInfo
  } = useInfoCard(String(data?.id))

  useEffect(() => {
    if(data) {
      reset({
        name: data.name,
        model: data.model,
        brand: data.brand,
        plat: data.plat,
        color: data.color,
        year: data.year,
        dailyRate: Number(data.dailyRate),
        seatCapacity: data.seatCapacity,
        category: data.category,
        transmission: data.transmission,
        fuelType: data.fuelType
      })
    }
  },[data])


  useEffect(() => {
    if(isSuccess) {
      refetch();
    }
  }, [isSuccess])


  const t = useTranslations("Admin.DetailUnitPage.InfoCard");


  const RenderLoading = () => (
      <Card className="w-full">
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-8 w-full" />
            </div>
            <div className="flex flex-col gap-3">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-8 w-full" />
            </div>
            <div className="flex flex-col gap-3">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-8 w-full" />
            </div>
            <div className="flex flex-col gap-3">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-8 w-full" />
            </div>
            <div className="flex flex-col gap-3">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-8 w-full" />
            </div>
            <div className="flex flex-col gap-3">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-8 w-full" />
            </div>
          </div>
        </CardContent>
      </Card>
  )

  return (
    isLoading || isRefetching ? 
      RenderLoading()
    : (
      <Card>
        <CardHeader>
          <CardTitle>
            {t("title")}
          </CardTitle>
          <CardDescription>
            {t("description")}
          </CardDescription>
        </CardHeader>
        <CardContent>       
          <form onSubmit={handleSubmit(onUpdateInfo)}>
            <div className="flex flex-col gap-4">
              {errors.root && (
                <p className="text-sm text-red-500">
                  {errors.root.message}
                </p>
              )}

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
              <div>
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
                {data?.discount > 0 && (
                  <div className="flex gap-2 mt-1">
                    <span className="text-foreground line-through">
                      Rp. {convertIDR(Number(data?.dailyRate))}  
                    </span> 
                    <span className="text-foreground font-bold">
                      Rp. {convertIDR(convertDiscount(Number(data?.dailyRate), data?.discount))}
                    </span>
                  </div>
                )}
              </div>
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
            </div>


            <div className="bg-gray-100 border-2 border-gray-200 mt-8 rounded-lg">
              <Button 
                type="submit" 
                className="w-full"
                disabled={isPending || isLoading || isRefetching}
              >
                {isPending ? <Spinner /> : t("save")}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    )
    
  )
}

export default InfoCard;