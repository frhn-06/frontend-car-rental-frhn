import StaffService from "@/services/staffService";
import { useMutation } from "@tanstack/react-query";

const useDeleteStaff = (id: string, func: () => void) => {

    const DeleteStaff = async () => {
        const {data} = await StaffService.delete(id);
        return data.data
    }
                
    const {
        mutate: mutate,
        isPending: isPending,
        isSuccess: isSuccess,
        isError: isError,
        error: error
    } = useMutation({
        mutationFn: DeleteStaff,
        onSuccess: () => {
            func()
        }
    })


    const onDeleteStaff = () => {
        mutate()
    }


    return {
        isPending,
        isSuccess,
        isError,
        error,

        onDeleteStaff
    }
}

export default useDeleteStaff