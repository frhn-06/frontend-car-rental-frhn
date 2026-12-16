"use client"
import { useForm } from "react-hook-form"
import { UnitValidationUpdate } from "./validation"
import { yupResolver } from "@hookform/resolvers/yup"
import UnitService from "@/services/unitService"
import { IUnitUpdate } from "@/types/unit"
import { useMutation } from "@tanstack/react-query"

const useInfoCard = (id: string) => {
    const {
        control,
        handleSubmit,
        formState: {errors},
        reset,
        setError
    } = useForm({
        resolver: yupResolver(UnitValidationUpdate)
    })
                
    const itemsSelectTransmission = [
        {
            value: "MANUAL",
            label: "Manual"
        },
        {
            value: "AUTOMATIC",
            label: "Automatic"
        }
    ]
    const itemsSelectFuelType = [
        {
            value: "PETROL",
            label: "Petrol"
        },
        {
            value: "DIESEL",
            label: "Diesel"
        }
    ]
    const itemsSelectCategory = [
        {
            value: "CITY_CAR",
            label: "City Car"
        },
        {
            value: "HATCHBACK",
            label: "Hatchback"
        },
        {
            value: "SEDAN",
            label: "Sedan"
        },
        {
            value: "MPV",
            label: "MPV"
        },
        {
            value: "SUV",
            label: "SUV"
        },
        {
            value: "PICKUP",
            label: "Pickup"
        }
    ]
                
    const updateUnit = async (payload: IUnitUpdate) => {
        const {data} = await UnitService.updateInfo(id, payload);
        return data.data
    }
                
    const {
        mutate,
        isPending,
        isSuccess,
        isError
    } = useMutation({
        mutationFn: updateUnit,
        onError: (error) => {
            setError("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: () => {
         
        }
    })


    const onUpdateInfo = (payload: IUnitUpdate) => {
        const data = {
            ...payload,
            year: String(payload.year),
            seatCapacity: String(payload.seatCapacity),
            dailyRate: String(payload.dailyRate)
        }
        mutate(data);
    }

    return {
        control,
        handleSubmit,
        errors,
        reset,
        setError,

        itemsSelectTransmission,
        itemsSelectCategory,
        itemsSelectFuelType,

        mutate,
        isPending,
        isSuccess,
        isError,

        onUpdateInfo
    }
}


export default useInfoCard;