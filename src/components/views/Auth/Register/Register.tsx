"use client"
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslations } from "next-intl";
import InputC from "@/components/customUi/InputC";
import InputPasswordC from "@/components/customUi/InputPasswordC";
import useRegister from "./useRegister";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Controller } from "react-hook-form";
import { Spinner } from "@/components/ui/spinner";

const Register = () => {
  const {
    isHidden,
    onSetHidden,

    handleSubmit,
    control,
    errors,
    
    onRegister,

    isPending
  } = useRegister()


  const t = useTranslations("RegisterPage")


  return(
    <div className="w-full min-h-svh flex flex-col lg:flex-row">
      <div className="h-60 lg:h-svh lg:flex-1 min-w-90 bg-primary">
        {/* oasang backgrounf gambar atau pasang gambar, nanti aja */}
      </div>

      <div className="lg:flex-3 p-4 flex justify-center items-center">
        <Card className="w-full max-w-md md:py-4 lg:py-6">
          <CardHeader>
            <CardTitle>
              {t("title")}
            </CardTitle>
            <CardDescription>
              {t("description")}
            </CardDescription>
            <CardAction>
              <Link 
                href={`/login`} 
                className="text-primary underline-offset-4 hover:underline"  
              >
                {t("signIn")}
              </Link>
            </CardAction>
          </CardHeader>


          <form onSubmit={handleSubmit(onRegister)}>
            <CardContent>
              <div className="flex flex-col gap-4">
                {errors.root && errors.root.type === "server" && (
                  <p className="text-red-500">
                    {errors.root.message}
                  </p>
                )}
                <Controller control={control} name="name" render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("name.label")} 
                    id={"name"} 
                    placeholder={t("name.placeholder")}
                    required
                    isInvalid={errors?.name !== undefined}
                    errorMessage={errors?.name?.message}
                  />
                )} />

                <Controller control={control} name="email" render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("email.label")} 
                    id={"email"} 
                    placeholder={t("email.placeholder")} 
                    typeInput="email"
                    required
                    isInvalid={errors?.email !== undefined}
                    errorMessage={errors?.email?.message}
                  />
                )} />

                <Controller control={control} name="phone" render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("phone.label")} 
                    id={"phone"} 
                    placeholder={t("phone.placeholder")} 
                    typeInput="tel"
                    isInvalid={errors?.phone !== undefined}
                    errorMessage={errors?.phone?.message}
                  />
                )} />
                
                <Controller control={control} name="password" render={({field}) => (
                  <InputPasswordC 
                    {...field}
                    label={t("password.label")} 
                    id={"password"} 
                    typeInput={isHidden.password ? "password" : "text"}
                    required
                    isHiddenControl
                    isHidden={isHidden.password}
                    onSetHidden={() => onSetHidden("password")}
                    isInvalid={errors?.password !== undefined}
                    errorMessage={errors?.password?.message}
                  />
                )} />

                <Controller control={control} name="confirmPassword" render={({field}) => (
                   <InputPasswordC 
                    {...field}
                    label={t("confirmPassword.label")} 
                    id={"password"} 
                    typeInput={isHidden.confirmPassword ? "password" : "text"}
                    required
                    isHiddenControl
                    isHidden={isHidden.confirmPassword}
                    onSetHidden={() => onSetHidden("confirmPassword")}
                    isInvalid={errors?.confirmPassword !== undefined}
                    errorMessage={errors?.confirmPassword?.message}
                  />
                )} />
 
              </div>
            </CardContent>


            <CardFooter className="flex-col gap-2">
              <Button 
                type="submit" 
                className="w-full cursor-pointer"
                disabled={isPending} 
              >
                {isPending ? <Spinner /> : t("mainButton")}
              </Button>

              <Button variant="outline" className="w-full">
                <div className="w-full h-full flex items-center justify-center">
                  <span>
                    {t("createWithGoogle")}
                  </span>
                  <div className="h-full w-fit p-1">
                    <Image src={`/images/google.png`} alt="google" width={50} height={50} className="h-full aspect-square object-contain" />
                  </div>
                </div>
              </Button>

              <div>
                <p className="text-sm text-muted-foreground">
                  {t("alreadyAccount")} <Link href={`/login`} className="text-primary hover:underline hover:underline-offset-4">{t("signIn")}</Link>
                </p>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default Register;