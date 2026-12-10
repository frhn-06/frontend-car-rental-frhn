"use client"
import { yupResolver } from "@hookform/resolvers/yup"
import { useState } from "react"
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import StaffValidation from "./validation"
import { IStaffPayload } from "@/types/staff"
import StaffService from "@/services/staffService"

const useCreateStaff = (func: () => void) => {

    const [isHidden, setHidden] = useState({
        password: true,
        confirmPassword: true
    })

    const onSetHidden = (key: "password" | "confirmPassword") => {
        setHidden((prev) => ({
            ...prev,
            [key]: !prev[key]
        }))
    }



    const {
        control,
        handleSubmit,
        formState: {errors},
        reset,
        setError
    } = useForm({
        resolver: yupResolver(StaffValidation),
        mode: 'onChange'
    })


    const CreateStaff = async (payload: IStaffPayload) => {
        const {data} = await StaffService.create(payload);
        return data.data 
    }


    const {
        mutate,
        isPending,
        isSuccess,
    } = useMutation({
        mutationFn: CreateStaff,
        onError: (error) => {
            setError("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: () => {
            reset();
            func()
        }
    })


    const onCreate = (payload: IStaffPayload) => {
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
        isHidden,
        onSetHidden,

        handleSubmit,
        control,
        errors,
        reset,
        
        onCreate,

        mutate,
        isSuccess,
        isPending,
    }
}


export default useCreateStaff