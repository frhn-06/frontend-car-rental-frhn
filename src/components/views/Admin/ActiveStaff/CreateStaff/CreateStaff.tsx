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
import useCreateStaff from "./useCreateStaff"
import InputPasswordC from "@/components/customUi/InputPasswordC"
import { useTranslations } from "next-intl"

type Props = {
  refetch: () => void;
}

const CreateStaff = (props: Props) => {
  const { 
    refetch,
  } = props;

  const [open, setOpen] = useState(false);

  const handleSuccessCreate = () => {
    setOpen(false);
    refetch();
  }

  const {
    isHidden,
    onSetHidden,

    handleSubmit,
    control,
    errors,
    reset,

    onCreate,

    isPending,
  } = useCreateStaff(handleSuccessCreate)

  
  const t = useTranslations("Admin.ActiveStaffPage.Create")

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button variant="outline">
            {t("trigger")}
          </Button>
        } 
      />
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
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
              
              <Controller control={control} name="password" render={({field}) => (
                <InputPasswordC 
                  {...field}
                  label={t("fields.password.label")} 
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
                  label={t("fields.confirmPassword.label")}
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

export default CreateStaff;