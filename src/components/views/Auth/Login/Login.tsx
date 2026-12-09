"use client"
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslations } from "next-intl";
import InputC from "@/components/customUi/InputC";
import InputPasswordC from "@/components/customUi/InputPasswordC";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Controller } from "react-hook-form";
import { Spinner } from "@/components/ui/spinner";
import useLogin from "./useLogin";
import { signOut } from "next-auth/react";

const Login = () => {
  const {
    isHidden,
    onSetHidden,

    handleSubmit,
    control,
    errors,
    
    onRegister,

    isPending
  } = useLogin()


  const t = useTranslations("LoginPage")


  return(
    <div className="w-full min-h-svh flex flex-col lg:flex-row-reverse">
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
                href={`/register`} 
                className="text-primary underline-offset-4 hover:underline"  
              >
                {t("signUpButton")}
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
                <Controller control={control} name="identifier" render={({field}) => (
                  <InputC 
                    {...field}
                    label={t("identifier.label")} 
                    id={"identifier"} 
                    placeholder={t("identifier.placeholder")}
                    required
                    isInvalid={errors?.identifier !== undefined}
                    errorMessage={errors?.identifier?.message}
                  />
                )} />

                
                <Controller control={control} name="password" render={({field}) => (
                  <InputPasswordC 
                    {...field}
                    label={t("password.label")} 
                    id={"password"} 
                    placeholder={t("password.placeholder")}
                    typeInput={isHidden.password ? "password" : "text"}
                    required
                    isHiddenControl
                    isHidden={isHidden.password}
                    onSetHidden={() => onSetHidden("password")}
                    isInvalid={errors?.password !== undefined}
                    errorMessage={errors?.password?.message}
                    isForgetPassword
                    textForgetPassword={t("forgotPassword")}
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
                    {t("loginWithGoogle")}
                  </span>
                  <div className="h-full w-fit p-1">
                    <Image src={`/images/google.png`} alt="google" width={50} height={50} className="h-full aspect-square object-contain" />
                  </div>
                </div>
              </Button>

              <div>
                <p className="text-sm text-muted-foreground">
                  {t("noAccount")} <Link href={`/register`} className="text-primary hover:underline hover:underline-offset-4">{t("signUp")}</Link>
                </p>
              </div>
            </CardFooter>
          </form>
        </Card>
        <Button onClick={async() => await signOut()}>
          out
        </Button>
      </div>
    </div>
  )
}

export default Login;