import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { validaitonBooking } from "./validation"
import { useMutation, useQuery } from "@tanstack/react-query"
import BookingService from "@/services/bookingService"
import { IBookingPayload } from "@/types/booking"
import SettingService from "@/services/setting.service"

const useDialogBooking = (func: () => void) => {
    const {
        control: controlBooking,
        handleSubmit: handleSubmitBooking,
        formState: {errors: errorsBooking},
        reset: resetBooking,
        setError: setErrorBooking,
        setValue: setValueBooking
    } = useForm({
        resolver: yupResolver(validaitonBooking)
    })


    const selectItemsPayment = [
        {label: "Full Payment", value: "FULL_PAYMENT"},
        {label: "Down Payment", value: "DOWN_PAYMENT"},
        {label: "Remaining Payment", value: "REMAINING_PAYMENT"},
    ]


    const Booking = async (payload: IBookingPayload) => {
        const {data} = await BookingService.create(payload);
        return data.data
    }

    const {
        mutate: mutateBooking,
        isPending: isPendingBooking,
        isSuccess: isSuccessBooking,
        isError: isErrorBooking
    } = useMutation({
        mutationFn: Booking,
        onError: (error) => {
            setErrorBooking("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: () => {
            func();
        }
    })  
    

    const findSetting = async () => {
        const {data} = await SettingService.find();
        return data.data
    }

    const {
        data: dataSetting,
        isLoading: isLoadingSetting,
        isError: isErrorSetting,
        error: errorSetting
    } = useQuery({
        queryKey: ["SettingInDialog"],
        queryFn: findSetting,
        enabled: true
    })
    
    
    const onBooking = (payload: IBookingPayload) => {
        const data = {
            ...payload,
            startAt: new Date(payload.startAt).toISOString(),
            endAt: new Date(payload.endAt).toISOString(),
        }
        console.log(data)
    }



    return {
        controlBooking,
        handleSubmitBooking,
        errorsBooking,
        resetBooking,
        setValueBooking,

        mutateBooking,
        isPendingBooking,
        isSuccessBooking,
        isErrorBooking,

        onBooking,
            
        selectItemsPayment,

        dataSetting,
        isLoadingSetting,
        isErrorSetting,
        errorSetting
    }
}

export default useDialogBooking