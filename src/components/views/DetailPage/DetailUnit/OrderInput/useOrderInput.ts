import OrderService from "@/services/orderService";
import { IAvailableChecking, IDataDialog, IReadyPayloadAvailableChecking } from "@/types/order";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { validaitonAvailableChecking } from "./validation";
import {  createFormatDate } from "@/utils/convert";
import { useState } from "react";



const useOrderInput = (unitId: number, func: () => void) => {
    const [dataDialogOrder, setDataDialogOrder] = useState<IDataDialog>()

    const {
        control: controlAvailableChecking,
        handleSubmit: handleSubmitAvailableChecking,
        formState: {errors: errorsAvailableChecking},
        reset: resetAvailableChecking,
        setError: setErrorAvailableChecking,
    } = useForm({
        resolver: yupResolver(validaitonAvailableChecking)
    })

    const availableChecking = async (payload: IReadyPayloadAvailableChecking) => {
        const {data} = await OrderService.availableChecking(payload);
        return data.data
    }

    const {
        mutate: mutateAvailableChecking,
        isPending: isPendingAvailableChecking,
        isSuccess: isSuccessAvailableChecking,
        isError: isErrorAvailableChecking
    } = useMutation({
        mutationFn: availableChecking,
        onError: (error) => {
            setErrorAvailableChecking("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: (data) => {
            func();
            setDataDialogOrder({
                unitId: data.unitId,
                startAt: data.startAt,
                endAt: data.endAt
            })
        }
    })  





    const onChecking = (payload: IAvailableChecking) => {
        const data = {
            unitId,
            startAt: (createFormatDate(payload.startDate, payload.startTime) as Date).toISOString(),
            endAt: (createFormatDate(payload.endDate, payload.endTime) as Date).toISOString()
        }

        mutateAvailableChecking(data)
    }


    
    
    return {
        controlAvailableChecking,
        handleSubmitAvailableChecking,
        errorsAvailableChecking,
        resetAvailableChecking,
        setErrorAvailableChecking,

        mutateAvailableChecking,
        isPendingAvailableChecking,
        isSuccessAvailableChecking,
        isErrorAvailableChecking,

        onChecking,


        dataDialogOrder,
        setDataDialogOrder
    }
}

export default useOrderInput