import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import { LimitItemsSelect } from "@/utils/template"
import { Field } from "@/components/ui/field"
import { useMemo } from "react"


type Props = {
  locale: "id" | "en"

  limit: number;
  bookingStatus: string;
  paymentStatus: string;
  
  onLimit: (v : number) => void
  onSelectBookingStatus: (v : string) => void
  onSelectPaymentStatus: (v : string) => void
  onSearch: (v : string) => void
}
const FilterBooking = (props: Props) => {
  const {
    locale,

    limit,
    bookingStatus,
    paymentStatus,

    onLimit,
    onSelectBookingStatus,
    onSelectPaymentStatus,
    onSearch
  } = props;

  const bookingStatusItems = [
    {value: "all", label: locale === "id" ? "Semua" : "All"},
    {value: "PENDING_PAYMENT", label: locale === "id" ? "Menunggu Pembayaran" : "Pending Payment"},
    {value: "CANCELLED", label: locale === "id" ? "Dibatalkan" : "Cancelled"},
    {value: "CONFIRMED", label: locale === "id" ? "Dikonfirmasi" : "Confirmed"},
    {value: "COMPLETED", label: locale === "id" ? "Selesai" : "Completed"},
    {value: "ONGOING", label: locale === "id" ? "Sedang Disewa" : "On Going"},
    {value: "EXPIRED", label: locale === "id" ? "Kadaluarsa" : "Expired"},
  ]


  const paymentStatusItems = [
    {value: "all", label: locale === "id" ? "Semua" : "All"},
    {value: "paid", label: locale === "id" ? "Lunas" : "Paid"},
    {value: "unpaid", label: locale === "id" ? "Belum Lunas" : "Unpaid"},
  ]




  const RenderSearch = useMemo(() => (
    <Field 
      orientation="horizontal" 
      className="w-full max-w-80 gap-2"
    >
      <Input 
        type="search" 
        placeholder={locale ? "Cari kode booking" : "Search booking code"}
        className="bg-primary-foreground focus:bg-primary-foreground/80"
        onChange={(e) => onSearch(e.target.value)}
      />
      <Button>
        <Search />
      </Button>
    </Field>
  ), [locale])


  const RenderBookingStatus = useMemo(() => ( 
    <div className="space-y-1">
      <label className="text-sm font-medium">
        {locale === "id" ? "Status Pesanan" : "Booking Status"}
      </label>
      <Select 
        items={bookingStatusItems} 
        value={bookingStatus || "all"}
        onValueChange={(value) => onSelectBookingStatus(String(value))}
      >
        <SelectTrigger className="w-fit min-w-46 bg-primary-foreground focus:bg-primary-foreground/80">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>
              {locale === "id" ? "Filter Status Pesanan" : "Booking Filter Status"}
            </SelectLabel>
            {bookingStatusItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),[bookingStatus, locale])



  const RenderPaymentStatus = useMemo(() => ( 
    <div className="space-y-1">
      <label className="text-sm font-medium">
        {locale === "id" ? "Status Pembayaran" : "Payment Status"}
      </label>
      <Select 
        items={paymentStatusItems} 
        value={paymentStatus || "all"}
        onValueChange={(value) => onSelectPaymentStatus(String(value))}
      >
        <SelectTrigger className="w-fit min-w-46 bg-primary-foreground focus:bg-primary-foreground/80">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>
              {locale === "id" ? "Filter Status Pembayaran" : "Payment Filter Status"}
            </SelectLabel>
            {paymentStatusItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>      
  ),[paymentStatus, locale])




  const RenderLimit = useMemo(() => ( 
    <div className="space-y-1">
      <label className="text-sm font-medium">
        {locale === "id" ? "Limit" : "Limit"}
      </label>
      <Select 
        items={LimitItemsSelect} 
        value={limit}
        onValueChange={(value) => onLimit(Number(value))}
      >
        <SelectTrigger className="w-fit min-w-46 bg-primary-foreground focus:bg-primary-foreground/80">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>
              {locale === "id" ? "Filter Limit Pesanan" : "Booking Status Limit"}
            </SelectLabel>
            {LimitItemsSelect.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),[limit, locale])

  return (
    <div className="space-y-4">       
      {RenderSearch}
    
      <div className="flex flex-wrap gap-1 items-end justify-between">
        {RenderBookingStatus}

        {RenderPaymentStatus}  

        {RenderLimit}
      </div>
    </div>
  )
}

export default FilterBooking