import UnitService from "@/services/unitService";
import { useMutation } from "@tanstack/react-query";

const useRemoveOneImage = (id: string, publicId: string, func: () => void) => {

    const removeOneImage = async () => {
        const {data} = await UnitService.removeOneOfImages(id, {publicId});
        return data.data
    }
                
    const {
        mutate: mutateRemoveImage,
        isPending: isPendingRemoveImage,
        isSuccess: isSuccessRemoveImage,
        isError: isErrorRemoveImage,
        error: errorRemoveImage
    } = useMutation({
        mutationFn: removeOneImage,
        onSuccess: () => {
            func()
        }
    })


    const onRemoveImage = () => {
        mutateRemoveImage()
    }


    return {
        isPendingRemoveImage,
        isSuccessRemoveImage,
        isErrorRemoveImage,
        errorRemoveImage,

        onRemoveImage
    }
}

export default useRemoveOneImage