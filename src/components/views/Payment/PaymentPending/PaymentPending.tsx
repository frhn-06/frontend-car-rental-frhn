"use client"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { useRouter } from "@/i18n/navigation"
import { IPayment } from "@/types/payment"
import { convertIDR, convertToLocaleDateFull } from "@/utils/convert"
import { AlertTriangle, Clock, CreditCard } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"

type Props = {
  locale: "id" | "en"
  data: IPayment
}

const PaymentPending = (props: Props) => {
  const {
    locale,
    data
  } = props

  const router = useRouter()

  const [loading, setLoading] = useState(false);


  const handleContinuePayment = () => {
    if (!data.snapToken) {
      alert("token pembayaran tidak tersedia")
      return;
    }

    if (!window.snap) {
      alert("Layanan pembayaran belum siap");
      return;
    }

    setLoading(true);

    window.snap.pay(data.snapToken, {
      onSuccess: (result) => {
        router.push(result.finish_redirect_url ?? "/payment/finish");
      },
      onPending: (result) => {
        router.push(result.finish_redirect_url ?? "/payment/finish");
      },
      onError: (result) => {
        router.push(result.finish_redirect_url ?? "/payment/finish");
      },
      onClose: () => {
        setLoading(false);
      },
    });
  };

  const t = useTranslations("PaymentPage.Pending")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
          <Clock className="h-8 w-8 text-amber-600" />
        </div>

        <h1 className="text-2xl font-bold">
          {t("Header.title")}
        </h1>

        <p className="text-sm text-muted-foreground">
          {t("Header.description")}
        </p>

        <p className="text-2xl font-bold">
          {convertIDR(Number(data.amount))}
        </p>
      </div>

      {/* Expired Warning */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 space-y-2">
        <div className="flex items-center gap-2 font-semibold text-amber-800">
          <AlertTriangle className="h-5 w-5" />
          {t("ExpiredWarning.title")}
        </div>

        <p className="text-sm text-amber-800">
          {t("ExpiredWarning.description")}
        </p>

        <p className="font-semibold text-amber-900">
          {convertToLocaleDateFull(new Date(data?.booking?.expiredAt as Date))}
        </p>

        <p className="text-xs text-amber-700">
          {t("ExpiredWarning.warning")}
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <Button
          className="w-full"
          onClick={handleContinuePayment}
          disabled={loading || new Date(data?.booking?.expiredAt as Date).getTime() <= new Date().getTime()}
        >
          <CreditCard className="mr-2 h-4 w-4" />
          {loading ? <Spinner /> : t("Action.continueButton")}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          {t("Action.description")}
        </p>
      </div>

    </div>
  )
}

export default PaymentPending