"use client"

import { IUnit } from "@/types/unit";
import useDiscountUnit from "./useDiscountUnit";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Percent } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { convertDiscount, convertIDR } from "@/utils/convert";
import { useTranslations } from "next-intl";

type Props = {
  data: IUnit;
  refetch: () => void;
  isRefetching: boolean;
  isLoading: boolean;
}

const DiscountUnit = (props: Props) => {
  const {
    data,
    refetch,
    isRefetching,
    isLoading
  } = props;


  const [openCleardiscount, setOpenClearDiscount] = useState(false)

  const [valueDiscount, setValueDiscount] = useState(
    String(data?.discount ?? 0)
  );

  const [openUpdateDiscount, setOpenUpdateDiscount] = useState(false);

  const [disabledDiscount, setDisabledDiscount] = useState(true);

  const {
    isPendingUpdateDiscount,
    isSuccessUpdateDiscount,
    isErrorUpdateDiscount,
    errorUpdateDiscount,

    onUpdateDiscount,

    isPendingClearDiscount,
    isSuccessClearDiscount,
    isErrorClearDiscount,
    errorClearDiscount,

    onClearDiscount
  } = useDiscountUnit(String(data?.id), {
    updateDiscount: () => {
      setOpenUpdateDiscount(false);
      setDisabledDiscount(true);
      setValueDiscount(String(data?.discount))
    },
    clearDiscount: () => setOpenClearDiscount(false)
  })



  const t = useTranslations("Admin.DetailUnitPage.SettingCard.DiscountUnit");
  

  useEffect(() => {
    if(isSuccessUpdateDiscount || isSuccessClearDiscount) refetch();
  },[isSuccessUpdateDiscount, isSuccessClearDiscount])

  
  const RenderDialogUpdateDiscount = () => (
    <Dialog
      open={openUpdateDiscount}
      onOpenChange={setOpenUpdateDiscount}
    >
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{t("dialogUpdate.title")}</DialogTitle>
        </DialogHeader>

        <div>
          <p>
            {t("dialogUpdate.descriptions.0", {
              discount: valueDiscount
            })}
          </p>

          <p>
            {t("dialogUpdate.descriptions.1", {
              price: `Rp. ${convertIDR(
                convertDiscount(Number(data?.dailyRate), Number(valueDiscount))
              )}`
            })}
          </p>

          {isErrorUpdateDiscount && (
            <p className="mt-1 text-red-500">
              {errorUpdateDiscount?.message}
            </p>
          )}
        </div>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Batal</Button>} />

          <Button
            onClick={() => onUpdateDiscount(Number(valueDiscount))}
            disabled={isPendingUpdateDiscount || isLoading || isRefetching}
          >
            {isPendingUpdateDiscount ? <Spinner /> : t("dialogUpdate.save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );


  const RenderDialogClearDiscount = () => (
    <Dialog
      open={openCleardiscount}
      onOpenChange={setOpenClearDiscount}
    >
      <DialogTrigger 
        render={
          <Button className="bg-red-500 text-primary-foreground hover:bg-red-400 active:scale-90 transition">
            {t("dialogClear.trigger")}
          </Button>
        } 
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{t("dialogClear.title")}</DialogTitle>
        </DialogHeader>

        <div>
          <p>
            {t("dialogClear.descriptions.0", {
              discount: convertIDR(Number(data?.discount))
            })}
          </p>
          <p>
            {t("dialogClear.descriptions.1", {
              price: `Rp. ${convertIDR(Number(data?.dailyRate))}`
            })}
          </p>
          {isErrorClearDiscount && (
            <p className="mt-1 text-red-500">
              {errorClearDiscount?.message}
            </p>
          )}
        </div>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">{t("dialogClear.cancel")}</Button>} />
          <Button 
            onClick={onClearDiscount}
            disabled={isPendingClearDiscount || isLoading || isRefetching}
          >
            {isPendingClearDiscount ? <Spinner /> : t("dialogClear.clear")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )


  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-end">
        <h1 className="font-bold text-primary text-lg">
          {t("title")}
        </h1>

        {data?.discount > 0 && (
          RenderDialogClearDiscount()
        )}
      </div>
    
      <p className="text-muted-foreground">
        {t("description")}
      </p>

      <div className="flex gap-4 items-center">
        <div className="relative">
          <Input
            className="pr-8 w-full max-w-xs"
            type="number"
            min={0}
            max={100}
            disabled={disabledDiscount}
            value={valueDiscount}
            onChange={(e) => setValueDiscount(e.target.value)}
          />
          <span className="absolute top-1/2 right-2 -translate-y-1/2">
            <Percent className="w-5 h-5 text-muted-foreground" />
          </span>
        </div>
        
        {disabledDiscount ? (
          <Button
            variant="outline"
            onClick={() => setDisabledDiscount(false)}
          >
            {t("change")}
          </Button>
        ) : (
          <>
            <Button
              onClick={() => setOpenUpdateDiscount(true)}
              disabled={!valueDiscount || Number(valueDiscount) < 0 || Number(valueDiscount) > 100}
            >
              {t("dialogUpdate.trigger")}
            </Button>

            {RenderDialogUpdateDiscount()}
          </>
        )}
      </div>
    </div>
  )
}

export default DiscountUnit;