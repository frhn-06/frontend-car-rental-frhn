import { IPayment } from "@/types/payment";
import { convertIDR } from "@/utils/convert"
import { useTranslations } from "next-intl";

type Props = {
	dailyRate: number;
	discount: number;
  totalPrice: number;
	payments: IPayment[]
}

const PriceInfo = (props: Props) => {
	const {
		dailyRate,
		discount,
		totalPrice,
		payments
	} = props

  const t = useTranslations("Customer.DetailBookingPage.PriceInfo")

	return (
		<section className="rounded-xl border bg-card p-4 space-y-3">
			<h2 className="font-semibold">
				{t("title")}
			</h2>
					
			<div className="flex justify-between text-sm">
				<span className="text-muted-foreground">
					{t("list.dailyRate")}
				</span>
				<span>
					{convertIDR(dailyRate)}
				</span>
			</div>
					
			{discount > 0 && (
				<div className="flex justify-between text-sm">
					<span className="text-muted-foreground">
						{t("list.discount")}
					</span>
					<span>{discount}%</span>
				</div>
			)}
					
			<div className="flex justify-between border-t pt-3 font-semibold">
				<span>
          {t("list.totalPrice")}
        </span>
					
				<span className="text-primary">
					{convertIDR(totalPrice)}
				</span>
			</div>
					
			{payments?.length > 0 && (
				<div className="space-y-2 border-t pt-3">
					<p className="text-sm font-medium">
						{t("list.paymentHistory")}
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
		</section>
	)
}

export default PriceInfo