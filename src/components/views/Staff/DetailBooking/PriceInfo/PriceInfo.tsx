import { IPayment } from "@/types/payment";
import { cls } from "@/utils/cls";
import { convertIDR } from "@/utils/convert"

type Props = {
	dailyRate: number;
	discount: number;
  totalPrice: number;
	payments: IPayment[]
  locale: "id" | "en"
}

const PriceInfo = (props: Props) => {
	const {
		dailyRate,
		discount,
		totalPrice,
		payments,
    locale
	} = props


  const isPaid = payments?.some(
    (payment: IPayment) => payment.status === "SUCCESS" && (payment.type === "FULL_PAYMENT" || payment.type === "REMAINNG_PAYMENT")
  )

	return (
		<section className="rounded-xl border bg-card p-4 space-y-3">
			<h2 className="font-semibold">
				{locale === "id" ? "Rincian Harga" : "Price Information"}
			</h2>
					
			<div className="flex justify-between text-sm">
				<span className="text-muted-foreground">
					{locale === "id" ? "Harga Normal Perhari" : "Normal Daily Rate"}
				</span>
				<span>
					{convertIDR(dailyRate)}
				</span>
			</div>
					
			{discount > 0 && (
				<div className="flex justify-between text-sm">
					<span className="text-muted-foreground">
						{locale === "id" ? "Diskon" : "Discount"}
					</span>
					<span>{discount}%</span>
				</div>
			)}
					
			<div className="flex justify-between border-t pt-3 font-semibold">
				<span>
          {locale === "id" ? "Total Biaya Booking" : "Booking Total Price"}
        </span>
					
				<span className="text-primary">
					{convertIDR(totalPrice)}
				</span>
			</div>
					
			{payments?.length > 0 && (
				<div className="space-y-2 border-t pt-3">
					<p className="text-sm font-medium">
						{locale === "id" ? "Riwayat Pembayaran" : "Payment History"}
					</p>
					
					{payments.map((payment:IPayment) => (
						<div
							key={payment.id}
							className="flex justify-between gap-2 text-sm"
						>
							<span className="text-muted-foreground">
								{payment.type.replaceAll("_", " ")}
							</span>
							<span>
								{convertIDR(Number(payment.amount))}
							</span>
						</div>
					))}
				</div>
			)}

      <div className="space-y-2 border-t pt-3">
				<p className="text-sm font-medium">
					{locale === "id" ? "Status Pembayaran" : "Payment Status"}
				</p>

        <p 
          className={cls("px-3 py-1 rounded-md w-fit", {
            "bg-green-100 text-green-700 " : isPaid,
            "bg-red-100 text-red-700" : !isPaid
          })}
        >
          {
            isPaid ?
            locale === "id" ? "Lunas" : "Paid" :
            locale === "id" ? "Belum Lunas" : "Unpaid"
          }
        </p>
			</div>
		</section>
	)
}

export default PriceInfo