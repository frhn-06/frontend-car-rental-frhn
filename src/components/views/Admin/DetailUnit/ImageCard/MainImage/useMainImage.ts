"use client"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import UnitService from "@/services/unitService"
import { useMutation } from "@tanstack/react-query"
import { IUnitImageValidation, UnitImageValidation } from "./validation"

const useMainImage = (id: string, func: () => void) => {
    const {
        control: controlMainImage,
        handleSubmit: handleSubmitMainImage,
        formState: {errors: errorMainImage},
        reset: resetMainImage,
        setError: setErrorMainImage
    } = useForm({
        resolver: yupResolver(UnitImageValidation)
    })
    
    
                
    const updateMainImage = async (form: FormData) => {
        const {data} = await UnitService.updateImage(id, form);
        return data.data
    }
                
    const {
        mutate: mutateMainImage,
        isPending: isPendingMainImage,
        isSuccess: isSuccessMainImage,
        isError: isErrorMainImage
    } = useMutation({
        mutationFn: updateMainImage,
        onError: (error) => {
            setErrorMainImage("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: () => {
            resetMainImage();
            func()
        }
    })


    const onUpdateMainImage = (payload: IUnitImageValidation) => {
        const form = new FormData();
        form.append("image", payload.image);
        mutateMainImage(form)
    }

    return {
        controlMainImage,
        handleSubmitMainImage,
        errorMainImage,
        resetMainImage,
        setErrorMainImage,

        mutateMainImage,
        isPendingMainImage,
        isSuccessMainImage,
        isErrorMainImage,

        onUpdateMainImage
    }
}


export default useMainImage;