"use client"
import { yupResolver } from "@hookform/resolvers/yup"
import { useState } from "react"
import { useForm } from 'react-hook-form'
import { ILogin } from "@/types/auth"
import { useMutation } from '@tanstack/react-query'
import LoginValidation from "./validation"
import { signIn } from "next-auth/react"

const useLogin = () => {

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
        resolver: yupResolver(LoginValidation),
        mode: 'onChange'
    })


    const Login = async (payload: ILogin) => {
        const result = await signIn("credentials", {
            identifier: payload.identifier,
            password: payload.password,
            redirect: false
        })

        if (result?.error) {
            throw new Error("Name / Email or Password is wrong");
        }

        if (result?.ok) {
            console.log(result);
        }
    }


    const {
        mutate,
        isPending,
        isSuccess,
    } = useMutation({
        mutationFn: Login,
        onError: (error) => {
            setError("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: (data) => {
            console.log("success", data)
            reset();
        
        }
    })


    const onRegister = (payload: ILogin) => {
        mutate(payload);
        // console.log(payload)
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


export default useLogin