"use client"
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cls } from "@/utils/cls";
import { convertFormatDate, createFormatDate } from "@/utils/convert";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { SetStateAction, useState } from "react";

type Props = {
  locale: "id" | "en";

  startInputDate: Date | undefined
  setStartInputDate: React.Dispatch<SetStateAction<Date | undefined>>
  endInputDate: Date | undefined
  setEndInputDate: React.Dispatch<SetStateAction<Date | undefined>>
  startTime: string | undefined
  setStartTime: React.Dispatch<SetStateAction<string | undefined>>
  endTime: string | undefined
  setEndTime: React.Dispatch<SetStateAction<string | undefined>>
}


const SelectDate = (props: Props) => {
  const {
    locale,

    startInputDate,
    setStartInputDate,
    endInputDate,
    setEndInputDate,
    startTime,
    setStartTime,
    endTime,
    setEndTime
  } = props;


  const [errorRequired, setErrorRequired] = useState<string>();


  const router = useRouter()
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  


  const t = useTranslations("UnitPage.HeroSection.selectFilterPeriode");


  const handleSelectDate = () => {
    const startReady = createFormatDate(startInputDate, startTime);
    const endReady = createFormatDate(endInputDate, endTime);

    if(!startReady || !endReady) {
      const errMsg = 
        locale === "id" ? "Waktu mulai boking dan waktu selesai boking harus diisi semua" :
        "Start date and end date most is required";
      setErrorRequired(errMsg);
      setTimeout(() => {
        setErrorRequired(undefined)  
      },5000)
      return
    }
    if((startReady.getTime() || endReady.getTime()) <= new Date().getTime()) {
      const errMsg = 
        locale === "id" ? "Waktu mulai boking atau waktu selesai boking sudah terlewat" :
        "Start date and or date be after now";
      setErrorRequired(errMsg);
      setTimeout(() => {
        setErrorRequired(undefined)  
      },5000)
      return
    }
    if(startReady.getTime() >= endReady.getTime()) {
      const errMsg = 
        locale === "id" ? "Waktu mulai boking harus sebelum waktu selesai boking" :
        "Start date be before end date";
      setErrorRequired(errMsg);
      setTimeout(() => {
        setErrorRequired(undefined)  
      },5000)
      return
    }

    const startDate = startReady.toISOString();
    const endDate = endReady.toISOString();
    
    params.set("start", String(startDate));
    params.set("end", String(endDate));

    router.replace(`${pathname}?${params}#unit-list`)
  }




  return (

    <div className="w-full max-w-4xl bg-primary p-4 rounded-4xl">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="shrink-0 flex flex-col lg:flex-row gap-1 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-2 gap-1">
            <div className="bg-white flex flex-col gap-1 px-3 py-2 justify-between">
              <p className="text-sm text-foreground">
                {t("startDate")}
              </p>
              <Popover>
                <PopoverTrigger render={
                  <Button variant="outline" id="date-picker-simple" className="bg-white w-full font-normal hover:bg-gray-100">
                    <span className={cls("text-gray-400", startInputDate && "text-foreground")}>
                      {startInputDate ? convertFormatDate(startInputDate): "dd/mm/yyyy"}
                    </span>
                  </Button>} 
                />
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={startInputDate}
                    onSelect={setStartInputDate}
                    defaultMonth={startInputDate}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="bg-white flex flex-col gap-1 px-3 py-2 justify-between">
              <p className="text-sm text-foreground">
                {t("startTime")}
              </p>
              <Input
                type="time"
                id="time-picker-optional"
                step="1800"
                defaultValue="00:00"
                className={cls("bg-white text-sm hover:bg-gray-100 text-gray-400", startTime && "text-foreground")}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1">
            <div className="bg-white flex flex-col gap-1 px-3 py-2 justify-between">
              <p className="text-sm text-foreground">
                {t("endDate")}
              </p>
              <Popover>
                <PopoverTrigger render={
                  <Button variant="outline" id="date-picker-simple" className="bg-white w-full font-normal hover:bg-gray-100">
                    <span className={cls("text-gray-400", endInputDate && "text-foreground")}>
                      {endInputDate ? convertFormatDate(endInputDate): "dd/mm/yyyy"}
                    </span>
                  </Button>} 
                />
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={endInputDate}
                    onSelect={setEndInputDate}
                    defaultMonth={endInputDate}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="bg-white flex flex-col gap-1 px-3 py-2 justify-between">
              <p className="text-sm text-foreground">
                {t("endTime")}
              </p>
              <Input
                type="time"
                id="time-picker-optional"
                step="1800"
                defaultValue="00:00"
                className={cls("bg-white text-sm hover:bg-gray-100 text-gray-400", endTime && "text-foreground")}
                onChange={(e) => setEndTime(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div 
          className="flex p-2 items-center justify-center bg-background rounded-2xl w-full cursor-pointer"
          onClick={handleSelectDate}
        >
          <span>
            {t("search")}
          </span>      
        </div>
      </div>



      <div className={cls(
        "opacity-0 flex items-center gap-4 text-red-500 bg-red-200 mt-4 px-1.5 py-0.5 rounded-2xl w-fit text-xs",
        errorRequired && "opacity-100"
        )}
      >
        <span>
          {errorRequired}
        </span>
        <X className="cursor-pointer h-4 w-4" onClick={() => setErrorRequired(undefined)} />
      </div>
    </div>
  )
}

export default SelectDate