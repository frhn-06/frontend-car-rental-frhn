import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { IUnitAddImageValidation, UnitAddImagesValidation } from "./validation";
import UnitService from "@/services/unitService";
import { useMutation } from "@tanstack/react-query";

const useAddImages = (id: string, func: () => void) => {
     const {
        control: controlAddImages,
        handleSubmit: handleSubmitAddImages,
        formState: {errors: errorAddImages},
        reset: resetAddImages,
        setError: setErrorAddImages
    } = useForm({
        resolver: yupResolver(UnitAddImagesValidation)
    })
    
    
                
    const addImages = async (form: FormData) => {
        const {data} = await UnitService.addImages(id, form);
        return data.data
    }
                
    const {
        mutate: mutateAddImages,
        isPending: isPendingAddImages,
        isSuccess: isSuccessAddImages,
        isError: isErrorAddImages,
    } = useMutation({
        mutationFn: addImages,
        onError: (error) => {
            setErrorAddImages("root", {
                type: "server",
                message: error.message
            })
        },
        onSuccess: () => {
            resetAddImages();
            func()
        }
    })


    const onAddImages = (payload: IUnitAddImageValidation) => {
        const form = new FormData();
        payload.images?.forEach((image) => {
            form.append("images", image)
        })

        mutateAddImages(form)
    }

    return {
        controlAddImages,
        handleSubmitAddImages,
        errorAddImages,
        resetAddImages,
        
        mutateAddImages,
        isPendingAddImages,
        isSuccessAddImages,
        isErrorAddImages,

        onAddImages
    }  
}

export default useAddImages