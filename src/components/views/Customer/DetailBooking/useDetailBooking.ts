import { useRouter } from "@/i18n/navigation";
import BookingService from "@/services/bookingService";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useState } from "react";

const useDetailBooking = () => {
    const params = useParams()
    const bookingCode = params.bookingCode;

    const router = useRouter()

    const [errorPayment, setErrorPayment] = useState<string>()


    const statusConfig = {
        PENDING_PAYMENT: {
            label: "Menunggu Pembayaran",
            variant: "secondary" as const,
        },
        CONFIRMED: {
            label: "Booking Dikonfirmasi",
            variant: "default" as const,
        },
        ONGOING: {
            label: "Sedang Berlangsung",
            variant: "outline" as const,
        },
        COMPLETED: {
            label: "Selesai",
            variant: "secondary" as const,
        },
        CANCELLED: {
            label: "Dibatalkan",
            variant: "destructive" as const,
        },
        EXPIRED: {
            label: "Kedaluwarsa",
            variant: "destructive" as const,
        },
    };

    const findBookingByBookingCode = async () => {
        const {data} = await BookingService.findByBookingCode(String(bookingCode));
        return data.data
    }

    const {
        data,
        isLoading,
        refetch,
        isRefetching,
        error,
        isError
    } = useQuery({
        queryKey: ["DetailBookingCustomer", bookingCode],
        queryFn: findBookingByBookingCode,
        enabled: true
    });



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
        statusConfig,

        data,
        isLoading,
        refetch,
        isRefetching,
        error,
        isError,

        payment,
        errorPayment
    }
}


export default useDetailBooking