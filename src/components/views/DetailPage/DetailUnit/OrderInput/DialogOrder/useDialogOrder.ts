import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { validaitonOrder } from "./validation"
import { IOrderPayload } from "@/types/order"
import OrderService from "@/services/orderService"
import { useMutation } from "@tanstack/react-query"

const useDialogOrder = (func: () => void) => {
    const {
        control: controlOrder,
        handleSubmit: handleSubmitOrder,
        formState: {errors: errorsOrder},
        reset: resetOrder,
        setError: setErrorOrder,
        setValue: setValueOrder
    } = useForm({
        resolver: yupResolver(validaitonOrder)
    })


    const selectItemsPayment = [
        {label: "Full Payment", value: "FULL_PAYMENT"},
        {label: "Down Payment", value: "DOWN_PAYMENT"},
        {label: "Remaining Payment", value: "REMAINING_PAYMENT"},
    ]


    const order = async (payload: IOrderPayload) => {
        const {data} = await OrderService.create(payload);
        return data.data
    }

    const {
        mutate: mutateOrder,
        isPending: isPendingOrder,
        isSuccess: isSuccessOrder,
        isError: isErrorOrder
    } = useMutation({
        mutationFn: order,
        onError: (error) => {
            setErrorOrder("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: () => {
            func();
        }
    })  
    
    
    
    const onOrder = (payload: IOrderPayload) => {
        console.log(payload)
    }



    return {
        controlOrder,
        handleSubmitOrder,
        errorsOrder,
        resetOrder,
        setValueOrder,

        mutateOrder,
        isPendingOrder,
        isSuccessOrder,
        isErrorOrder,

        onOrder,
            
        selectItemsPayment
    }
}

export default useDialogOrder