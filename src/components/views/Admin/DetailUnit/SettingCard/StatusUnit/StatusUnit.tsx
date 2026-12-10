import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useEffect, useState } from "react";
import useStatusUnit from "./useStatusUnit";
import { IUnit } from "@/types/unit";
import { Spinner } from "@/components/ui/spinner";
import { cls } from "@/utils/cls";
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "next-intl";

type Props = {
  data: IUnit;
  refetch: () => void;
  isRefetching: boolean;
  isLoading: boolean;
}

const StatusUnit = (props: Props) => {
  const {
    data,
    refetch,
    isRefetching,
    isLoading,
  } = props;

  const [open, setOpen] = useState(false);

  const {
    itemsSelectStatus,

    isPending,
    isSuccess,
    isError,
    error,

    onUpdateStatus
  } = useStatusUnit(String(data?.id), () => setOpen(false))

  const [valueDialog, setValuedialog] = useState<string | null>(null)


  const t = useTranslations("Admin.DetailUnitPage.SettingCard.StatusUnit");


  useEffect(() => {
    if(isSuccess) refetch()
  }, [isSuccess])

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-end">
        <h1 className="font-bold text-primary text-lg">
          {t("title")}
        </h1>
        <Badge className="h-fit" variant="secondary">
          <div className={cls("h-5 w-5 rounded-full", {
            "bg-green-500" : data?.status === "ACTIVE",
            "bg-yellow-400" : data?.status === "MAINTENANCE",
            "bg-red-400" : data?.status === "INACTIVE"
          })} />
          {data?.status}
        </Badge>
      </div>

      <p className="text-muted-foreground">
        {t("description")}
      </p>



      <div className="mt-2">
        <Select 
          items={itemsSelectStatus}
          value={data?.status ?? ""}
          onValueChange={(value) => {
            if(value !== data?.status) {
              setValuedialog(value);
              setOpen(true);
            } 
          }}
        >
          <SelectTrigger className="w-full max-w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>
                Status
              </SelectLabel>
              {itemsSelectStatus.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>




        {/* dialog */}
        <Dialog
          open={open}
          onOpenChange={setOpen}
        >        
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Ubah Status</DialogTitle>
            </DialogHeader>

            <div>
              <p>
                Anda yakin untuk mengubah status unit menjadi {valueDialog}?
              </p>
              {isError && (
                <p className="mt-1 text-red-500">
                  {error?.message}
                </p>
              )}
            </div>

            <DialogFooter>
              <Button 
                onClick={() => valueDialog && onUpdateStatus(valueDialog)}
                disabled={isPending || isLoading || isRefetching}
              >
                {isPending ? <Spinner /> : "Ubah"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

    </div>
  )
}

export default StatusUnit;

