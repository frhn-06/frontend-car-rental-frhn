import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { IPayment } from "@/types/payment"
import { convertIDR } from "@/utils/convert"
import { AlertCircle, ClipboardList, RefreshCw } from "lucide-react"

type Props = {
  locale: "id" | "en"
  data: IPayment
}

const PaymentFailed = (props: Props) => {
  const {
    locale,
    data
  } = props;

  return(
    <div className="space-y-6">
      {/* Status */}
      <div className="space-y-3 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <AlertCircle className="h-8 w-8 text-red-600" />
        </div>

        <h1 className="text-2xl font-bold">
          Pembayaran Belum Berhasil
        </h1>

        <p className="text-sm text-muted-foreground">
          Terjadi kendala saat memproses pembayaran kamu.
          Silakan periksa status transaksi sebelum mencoba kembali.
        </p>
      </div>

      {/* Payment Information */}
      <div className="rounded-xl border p-5 text-center space-y-2">
        <p className="text-sm text-muted-foreground">
          Total Pembayaran
        </p>

        <h2 className="text-3xl font-bold">
          {convertIDR(Number(data.amount))}
        </h2>

        <p className="text-sm font-medium text-red-600">
          {data.status}
        </p>
      </div>

      {/* Warning */}
      <div className="rounded-xl border border-red-200 bg-red-50 p-4">
        <div className="flex gap-2 text-red-800">
          <AlertCircle className="h-5 w-5 shrink-0" />

          <p className="text-sm">
            Jangan melakukan pembayaran ulang sebelum
            memastikan transaksi sebelumnya belum berhasil.
            Status pembayaran dapat diperiksa melalui
            halaman Booking Saya.
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3 flex flex-col">
        <Link href="/customer/booking">
          <Button className="w-full">
            <RefreshCw className="mr-2 h-4 w-4" />
            Periksa Status Booking
          </Button>
        </Link>

        <Link href="/">
          <Button className="w-full">
            <ClipboardList className="mr-2 h-4 w-4" />
            Kembali ke Beranda
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default PaymentFailed