"use client"
import { yupResolver } from "@hookform/resolvers/yup"
import { useState } from "react"
import { useForm } from 'react-hook-form'
import RegisterValidation from "./validation"
import { IRegister } from "@/types/auth"
import AuthService from "@/services/authService"
import { useMutation } from '@tanstack/react-query'
import { signIn } from "next-auth/react"

const useRegister = () => {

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
        resolver: yupResolver(RegisterValidation),
        mode: 'onChange'
    })


    const Register = async (payload: IRegister) => {
        const {data} = await AuthService.register(payload);
        return data.data 
    }


    const {
        mutate,
        isPending,
        isSuccess,
    } = useMutation({
        mutationFn: Register,
        onError: (error) => {
            setError("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: async (data) => {
            reset();

            const result = await signIn("credentials-after-register", {
                id: data.id,
                redirect: false
            })

            if(result?.error) {
                console.log("success register but error login")
            }
        }
    })


    const onRegister = (payload: IRegister) => {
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
        
        onRegister,

        mutate,
        isSuccess,
        isPending
    }
}


export default useRegister