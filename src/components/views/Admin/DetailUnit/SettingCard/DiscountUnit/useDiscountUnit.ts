"use client"

import { useMutation } from "@tanstack/react-query"
import { IUnitDiscont } from "@/types/unit"
import UnitService from "@/services/unitService"

const useDiscountUnit = (id: string, callback: {
    updateDiscount: ()  => void,
    clearDiscount: () => void
}) => {

     const updateDiscount = async (payload: IUnitDiscont) => {
        const {data} = await UnitService.updateDiscount(id, payload);
        return data.data
    }
                
    const {
        mutate: mutateUpdateDiscount,
        isPending: isPendingUpdateDiscount,
        isSuccess: isSuccessUpdateDiscount,
        isError: isErrorUpdateDiscount,
        error: errorUpdateDiscount
    } = useMutation({
        mutationFn: updateDiscount,
        onError: () => {
           
        },
        onSuccess: () => {
            callback.updateDiscount()
        }
    })


    const clearDiscount = async () => {
        const {data} = await UnitService.clearDiscount(id);
        return data.data
    }
                
    const {
        mutate: mutateClearDiscount,
        isPending: isPendingClearDiscount,
        isSuccess: isSuccessClearDiscount,
        isError: isErrorClearDiscount,
        error: errorClearDiscount
    } = useMutation({
        mutationFn: clearDiscount,
        onError: () => {
           
        },
        onSuccess: () => {
            callback.clearDiscount()
        }
    })


    const onUpdateDiscount = (discount: number) => {
       mutateUpdateDiscount({
        discount
       })
    }

    const onClearDiscount = () => {
       mutateClearDiscount()
    }
    
    
    return {
        isPendingUpdateDiscount,
        isSuccessUpdateDiscount,
        isErrorUpdateDiscount,
        errorUpdateDiscount,

        onUpdateDiscount,

        isPendingClearDiscount,
        isSuccessClearDiscount,
        isErrorClearDiscount,
        errorClearDiscount,

        onClearDiscount
    }
}

export default useDiscountUnit