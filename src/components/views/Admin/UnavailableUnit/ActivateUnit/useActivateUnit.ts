import UnitService from "@/services/unitService";
import { useMutation } from "@tanstack/react-query";

const useActivate = (id: string, func: () => void) => {

    const activateUnit = async () => {
        const {data} = await UnitService.activate(id, {status: "ACTIVE"});
        return data.data
    }
                
    const {
        mutate: mutateActivateUnit,
        isPending: isPendingActivateUnit,
        isSuccess: isSuccessActivateUnit,
        isError: isErrorActivateUnit,
        error: errorActivateUnit
    } = useMutation({
        mutationFn: activateUnit,
        onSuccess: () => {
            func();
        }
    })


    const onActivateUnit = () => {
        mutateActivateUnit()
    }


    return {
        isPendingActivateUnit,
        isSuccessActivateUnit,
        isErrorActivateUnit,
        errorActivateUnit,

        onActivateUnit
    }
}

export default useActivate