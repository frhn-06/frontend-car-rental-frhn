import StaffService from "@/services/staffService";
import { useMutation } from "@tanstack/react-query";

const useActivateStaff = (id: string, func: () => void) => {

    const ActivateStaff = async () => {
        const {data} = await StaffService.activate(id);
        return data.data
    }
                
    const {
        mutate: mutate,
        isPending: isPending,
        isSuccess: isSuccess,
        isError: isError,
        error: error
    } = useMutation({
        mutationFn: ActivateStaff,
        onSuccess: () => {
            func()
        }
    })


    const onActivateStaff = () => {
        mutate()
    }


    return {
        isPending,
        isSuccess,
        isError,
        error,

        onActivateStaff
    }
}

export default useActivateStaff