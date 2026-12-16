import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { UnitValidation } from "./validation"
import type { IUnitValidation } from "./validation"
import UnitService from "@/services/unitService"
import { useMutation } from "@tanstack/react-query"

const useCreateUnit = (func: () => void) => {
    const {
        control,
        handleSubmit,
        formState: {errors},
        reset,
        setError
    } = useForm({
        resolver: yupResolver(UnitValidation),
        defaultValues: {
            image: undefined
        }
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

    const createUnit = async (form: FormData) => {
        const {data} = await UnitService.create(form);
        return data.data
    }

    const {
        mutate,
        isPending,
        isSuccess,
        isError
    } = useMutation({
        mutationFn: createUnit,
        onError: (error) => {
            setError("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: () => {
            reset();
            func();
        }
    })

    const onCreate = (payload: IUnitValidation) => {
        console.log(payload);
        const form = new FormData()
        form.append("name", payload.name);
        form.append("model", payload.model);
        form.append("brand", payload.brand);
        form.append("plat", payload.plat);
        form.append("color", payload.color);
        form.append("year", String(payload.year));
        form.append("dailyRate", String(payload.dailyRate));
        form.append("seatCapacity", String( payload.seatCapacity));
        form.append("category", payload.category.toUpperCase());
        form.append("transmission", payload.transmission.toUpperCase());
        form.append("fuelType", payload.fuelType.toUpperCase());
        form.append("image", payload.image);
        if(payload.images && payload.images.length > 0) {
            payload.images.forEach((image) => {
                form.append("images", image)
            })
        }
        mutate(form);
    }


    return {
        control,
        handleSubmit,
        errors,
        reset,

        itemsSelectTransmission,
        itemsSelectCategory,
        itemsSelectFuelType,
        
        isPending,
        isError,
        isSuccess,

        onCreate
    }
}

export default useCreateUnit