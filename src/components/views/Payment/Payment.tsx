import { IPayment } from "@/types/payment"
import PaymentSuccess from "./PaymentSuccess"
import PaymentPending from "./PaymentPending"
import PaymentFailed from "./PaymentFailed"


type Props = {
  locale: "id" | "en"
  payment: IPayment
}
const Payment = (props: Props) => {
  const {
    locale,
    payment
  } = props

  console.log(payment)

  const RenderContent = () => {
    switch(payment.status) {
      case "PENDING" :
        return (
          <PaymentPending 
            locale={locale}
            data={payment}
          />
        )
      case "SUCCESS" :
        return (
          <PaymentSuccess
            locale={locale}
            data={payment}
          />
        )
      case "FAILED" :
        return (
          <PaymentFailed 
            locale={locale}
            data={payment}
          />
        )
      default :
      return (
        <div>
          payment status unidentifier
        </div>
      )

    }
  }

  return (
    <main className="min-h-svh bg-muted/30 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        {RenderContent()}
      </div>
    </main>

  )
}

export default Payment