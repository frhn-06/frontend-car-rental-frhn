import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { handoverValidation } from "./validation"
import { useMutation } from "@tanstack/react-query"
import { IBookingHandoverPayload } from "@/types/booking"
import BookingService from "@/services/bookingService"

const useDialogCreateHandover = (bookingCode: string, func: () => void) => {
    const {
        control,
        handleSubmit,
        formState: {errors},
        reset,
        setError
    } = useForm({
        resolver: yupResolver(handoverValidation)
    })



    const createHandover = async (payload: IBookingHandoverPayload) => {
        const {data} = await BookingService.createHandover(bookingCode, payload);
        return data.data
    }

    const {
        mutate,
        isPending,
        isSuccess,
        isError
    } = useMutation({
        mutationFn: createHandover,
        onError: (error) => {
            setError("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: () => {
            reset();
            func();
        }
    })

    const onCreateHandover = (payload: IBookingHandoverPayload) => {
        const data =  {
            ...payload,
            driverNik: String(payload.driverNik),
            ...(payload.driverSimNumber && {
                driverSimNumber: String(payload.driverSimNumber),
            })
        }

        mutate(data)
    }


    return {
        control,
        handleSubmit,
        errors,
        reset,

        isPending,
        isError,
        isSuccess,

        onCreateHandover
    }
}

export default useDialogCreateHandover