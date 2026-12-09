"use client"
import UnitService from "@/services/unitService"
import { useMutation } from "@tanstack/react-query"

const useDeleteUnit = (id: string, func: () => void) => {
    
    const deleteUnit = async () => {
        const {data} = await UnitService.delete(id);
        return data.data
    }

    const {
        mutate,
        isPending,
        isSuccess,
        isError,
        error
    } = useMutation({
        mutationFn: deleteUnit,
        onError: () => {
           
        },
        onSuccess: () => {
            func();
        }
    })

    const onDelete = () => {
       mutate()
    }


    return {      
        isPending,
        isError,
        isSuccess,
        error,

        onDelete
    }
}

export default useDeleteUnit