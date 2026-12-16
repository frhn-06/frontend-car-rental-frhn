
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cls } from "@/utils/cls";
import { convertFormatDate, createFormatDate } from "@/utils/convert";
import { SetStateAction, useState } from "react";

type Props = {
  setStartDate: React.Dispatch<SetStateAction<string | undefined>>;
  setEndDate: React.Dispatch<SetStateAction<string | undefined>>;
}


const SelectDate = (props: Props) => {
  const {
    setStartDate,
    setEndDate
  } = props;

  const [startInputDate, setStartInputDate] = useState<Date>()
  const [endInputDate, setEndInputDate] = useState<Date>()
  const [startTime, setStartTime] = useState<string>()
  const [endTime, setEndTime] = useState<string>()

  const handleSelectDate = () => {
    const dateReady = createFormatDate(startInputDate, startTime);
    const endReady = createFormatDate(endInputDate, endTime);

    if(dateReady) setStartDate(dateReady.toISOString())
    if(endReady) setEndDate(endReady.toISOString())
  }




  return (

    <div className="w-full max-w-4xl bg-primary p-4">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="shrink-0 flex flex-col lg:flex-row gap-1 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-2 gap-1">
            <div className="bg-white flex flex-col gap-1 px-3 py-2 justify-between">
              <p className="text-sm text-foreground">
                Tanggal mulai boking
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
                Waktu mulai boking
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
                Tanggal selesai boking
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
                Waktu selesai boking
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
            Cari
          </span>      
        </div>
      </div>
    </div>
  )
}

export default SelectDate