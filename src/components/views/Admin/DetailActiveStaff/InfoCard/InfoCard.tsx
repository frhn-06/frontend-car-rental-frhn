"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import useInfoCard from "./useInfoCard";
import { useEffect } from "react";
import { Controller } from "react-hook-form";
import InputC from "@/components/customUi/InputC";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { IStaff } from "@/types/staff";
import { useTranslations } from "next-intl";

type Props = {
  data: IStaff;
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

    isPending,
    isSuccess,

    onUpdateInfo
  } = useInfoCard(String(data?.id))

  useEffect(() => {
    if(data) {
      reset({
        name: data.name,
        email: data.email,
        ...(data?.phone && {
          phone: data.phone
        }) 
      })
    }
  },[data])


  useEffect(() => {
    if(isSuccess) {
      refetch();
    }
  }, [isSuccess])


  const t = useTranslations("Admin.DetailActiveStaffPage.InfoCard");


  const RenderLoading = () => (
      <Card className="w-full">
        <CardHeader>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-6 w-[90%]" />
          </div>
        </CardHeader>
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

              <Controller control={control} name="name" render={({field}) => (
                <InputC 
                  {...field}
                  label={t("fields.name.label")}
                  id={"name"} 
                  placeholder={t("fields.name.placeholder")}
                  required
                  isInvalid={errors?.name !== undefined}
                  errorMessage={errors?.name?.message}
                />
              )} />

              <Controller control={control} name="email" render={({field}) => (
                <InputC 
                  {...field}
                  label={t("fields.email.label")}
                  id={"email"} 
                  placeholder={t("fields.email.placeholder")}
                  typeInput="email"
                  required
                  isInvalid={errors?.email !== undefined}
                  errorMessage={errors?.email?.message}
                />
              )} />

              <Controller control={control} name="phone" render={({field}) => (
                <InputC 
                  {...field}
                  label={t("fields.phone.label")}
                  id={"phone"} 
                  placeholder={t("fields.phone.placeholder")}
                  typeInput="tel"
                  isInvalid={errors?.phone !== undefined}
                  errorMessage={errors?.phone?.message}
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