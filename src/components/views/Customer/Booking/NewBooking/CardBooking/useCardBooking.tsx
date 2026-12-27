import { useRouter } from "@/i18n/navigation";
import { IBooking } from "@/types/booking";
import { useState } from "react";

const useCardBooking = (data: IBooking) => {
    const router = useRouter()

    const [errorPayment, setErrorPayment] = useState<string>()



    const statusConfig = {
		PENDING_PAYMENT: {
			label: "Pending",
			variant: "secondary" as const,
		},
		CONFIRMED: {
			label: "Confirmed",
			variant: "default" as const,
		},
		ONGOING: {
			label: "Ongoing",
			variant: "outline" as const,
		},
	};

	const status = statusConfig[data?.status as "PENDING_PAYMENT" | "CONFIRMED" | "ONGOING"];
    
   

    const payment = () => {
        const snapToken = data?.payments?.[0].snapToken;
        if(!snapToken) {
          setErrorPayment("Token Pembayaran not detected")
          return
        }
    
        if(!window.snap) {
          setErrorPayment("Midtrans is not ready")
          return
        }
    
        window.snap.pay(snapToken, {
            onSuccess(result) {
                console.log("Payment success ", result)
                router.push(result.finish_redirect_url ?? "/booking/finish");
            },
            onPending(result) {
                console.log("Payment pending ", result)
                router.push(result.finish_redirect_url ?? "/booking/finish");
            },
            onError(result) {
                console.log("Payment error ", result)
                router.push(result.finish_redirect_url ?? "/booking/finish");
            },
            onClose() {
                console.log("Payment pop up closed")
            }
        })
    }

    return {
        errorPayment,
        payment,

        status
    }
}

export default useCardBooking;