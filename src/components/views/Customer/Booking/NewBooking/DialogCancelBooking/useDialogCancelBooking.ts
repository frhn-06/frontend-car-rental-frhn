"use client"
import BookingService from "@/services/bookingService"
import { useMutation } from "@tanstack/react-query"

const useDialogCancelBooking = (id: number, func: () => void) => {
    
    const cancelBooking = async () => {
        const {data} = await BookingService.cancel(id);
        return data.data
    }

    const {
        mutate,
        isPending,
        isSuccess,
        isError,
        error
    } = useMutation({
        mutationFn: cancelBooking,
        onError: () => {
           
        },
        onSuccess: () => {
            func();
        }
    })

    const onCancel = () => {
       mutate()
    }


    return {      
        isPending,
        isError,
        isSuccess,
        error,

        onCancel
    }
}

export default useDialogCancelBooking