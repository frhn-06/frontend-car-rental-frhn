"use client"

import UnitService from "@/services/unitService"
import { IUnitStatus } from "@/types/unit"
import { useMutation } from "@tanstack/react-query"


const useStatusUnit = (id: string, func: () => void) => {
                
    const itemsSelectStatus = [
        {
            value: "ACTIVE",
            label: "Active"
        },
        {
            value: "MAINTENANCE",
            label: "Maintenance"
        },
        {
            value: "INACTIVE",
            label: "InActive"
        }
    ]
   
    const updateUnitStatus = async (payload: IUnitStatus) => {
        const {data} = await UnitService.updateStatus(id, payload);
        return data.data
    }
                
    const {
        mutate,
        isPending,
        isSuccess,
        isError,
        error
    } = useMutation({
        mutationFn: updateUnitStatus,
        onError: () => {
           
        },
        onSuccess: () => {
            func();
        }
    })


    const onUpdateStatus = (status: string) => {
       mutate({status} as IUnitStatus)
    }

    return {
        itemsSelectStatus,

        mutate,
        isPending,
        isSuccess,
        isError,
        error,

        onUpdateStatus
    }
}


export default useStatusUnit;