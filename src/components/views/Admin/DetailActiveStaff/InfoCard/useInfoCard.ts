"use client"
import { useForm } from "react-hook-form"
import StafUpdateInfofValidation from "./validation"
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation } from "@tanstack/react-query"
import { IStaffUpdateInfoPayload } from "@/types/staff"
import StaffService from "@/services/staffService"

const useInfoCard = (id: string) => {
    const {
        control,
        handleSubmit,
        formState: {errors},
        reset,
        setError
    } = useForm({
        resolver: yupResolver(StafUpdateInfofValidation)
    })
            
                
    const updateInfo = async (payload: IStaffUpdateInfoPayload) => {
        const {data} = await StaffService.updateInfo(id, payload);
        return data.data
    }
                
    const {
        mutate,
        isPending,
        isSuccess,
        isError
    } = useMutation({
        mutationFn: updateInfo,
        onError: (error) => {
            setError("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: () => {
         
        }
    })


    const onUpdateInfo = (payload: IStaffUpdateInfoPayload) => {
        const {phone, ...rest} = payload
        const data = {
            ...rest,
            ...(phone && {
                phone
            })
        }
        
        mutate(data);
    }

    return {
        control,
        handleSubmit,
        errors,
        reset,
        setError,

        mutate,
        isPending,
        isSuccess,
        isError,

        onUpdateInfo
    }
}


export default useInfoCard;