import { generateBookingQRCode } from "@/utils/qrcode";
import { CheckCircle2, Copy, Loader2, QrCode } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image"
import { useEffect, useState } from "react";

type Props = {
  showQRCode: boolean;
  bookingCode: string;

  locale: "id" | "en"
  
}
const QRCode = (props: Props) => {
  const {
    bookingCode,
    showQRCode,

    locale
  } = props


  const [qrCode, setQrCode] = useState<string | null>(null);
  const [qrLoading, setQrLoading] = useState(false);
  const [qrError, setQrError] = useState(false);

  const [copied, setCopied] = useState(false);



  const handleCopy = async () => {
    await navigator.clipboard.writeText(bookingCode);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };


  useEffect(() => {
    if (!showQRCode) {
      // setQrCode(null);
      return;
    }
  
    let active = true;
  
    async function generateQR() {
      try {
        setQrLoading(true);
        setQrError(false);
  
        const result = await generateBookingQRCode(bookingCode, locale);
  
        if (active) {
          setQrCode(result);
        }
      } catch (error) {
        console.error("Generate QR Code Error:", error);
  
        if (active) {
          setQrError(true);
        }
      } finally {
        if (active) {
          setQrLoading(false);
        }
      }
    }
  
    generateQR();
  
    return () => {
      active = false;
    };
  }, [bookingCode, locale, showQRCode])


  const t = useTranslations("Customer.DetailBookingPage.QRCode")

  return (
    <section className="overflow-hidden rounded-2xl border bg-card">
      <div className="bg-primary px-5 py-4 text-primary-foreground">
        <div className="flex items-center gap-2">
          <QrCode className="size-5" />

          <h2 className="font-semibold">
            {t("title")}
          </h2>
        </div>

        <p className="mt-1 text-sm opacity-85">
          {t("description")}
        </p>
      </div>

      <div className="flex flex-col items-center gap-3 p-6">
        {qrLoading && (
          <div className="flex h-56 items-center justify-center">
            <Loader2 className="size-8 animate-spin text-primary" />
          </div>
        )}

        {qrError && (
          <div className="flex h-56 flex-col items-center justify-center gap-2 text-center">
            <QrCode className="size-10 text-muted-foreground" />

            <p className="text-sm font-medium">
              {t("Error.message")}
            </p>

            <p className="text-xs text-muted-foreground">
              {t("Error.instruction")}
            </p>
          </div>
        )}

        {qrCode && (
          <div className="rounded-xl border bg-white p-3">
            <Image
              src={qrCode}
              alt={`QR Code ${bookingCode}`}
              width={240}
              height={240}
              unoptimized
              priority
            />
          </div>
        )}

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            BOOKING CODE
          </p>

          <div className="mt-1 flex items-center justify-center gap-2">
            <p className="font-semibold tracking-wide">
              {bookingCode}
            </p>

            <button
              type="button"
              onClick={handleCopy}
              className="text-muted-foreground hover:text-primary"
              title="Salin booking code"
            >
              {copied ? (
                <CheckCircle2 className="size-4 text-green-600" />
              ) : (
                <Copy className="size-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-green-500/10 px-3 py-2 text-xs text-green-700 dark:text-green-400">
          <CheckCircle2 className="size-4" />
          {t("description2")}
        </div>
      </div>
    </section>
  )
}

export default QRCode