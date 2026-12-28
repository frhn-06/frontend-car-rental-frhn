import { CheckCircle2, Copy} from "lucide-react";
import { useState } from "react";

type Props = {
  bookingCode: string;

  locale: "id" | "en"
  
}
const QRCode = (props: Props) => {
  const {
    bookingCode,
    locale
  } = props

  const [copied, setCopied] = useState(false);



  const handleCopy = async () => {
    await navigator.clipboard.writeText(bookingCode);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };


  return (
    <section className="overflow-hidden rounded-2xl border bg-card">
      <div className="bg-primary px-5 py-4 text-primary-foreground">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold">
            {locale === "id" ? "Tiket digital Pesanan" : "Booking Digital Ticket"}
          </h2>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 p-6">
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
      </div>
    </section>
  )
}

export default QRCode