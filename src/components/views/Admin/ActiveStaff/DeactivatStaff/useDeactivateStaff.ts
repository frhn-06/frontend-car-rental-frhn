import StaffService from "@/services/staffService";
import { useMutation } from "@tanstack/react-query";

const useDeactivateStaff = (id: string, func: () => void) => {

    const deactivateStaff = async () => {
        const {data} = await StaffService.deactivate(id);
        return data.data
    }
                
    const {
        mutate: mutate,
        isPending: isPending,
        isSuccess: isSuccess,
        isError: isError,
        error: error
    } = useMutation({
        mutationFn: deactivateStaff,
        onSuccess: () => {
            func()
        }
    })


    const onDeactivateStaff = () => {
        mutate()
    }


    return {
        isPending,
        isSuccess,
        isError,
        error,

        onDeactivateStaff
    }
}

export default useDeactivateStaff