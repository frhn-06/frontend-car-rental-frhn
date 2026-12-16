import UnitService from "@/services/unitService"
import { useQuery } from "@tanstack/react-query";

const useUnit = () => {
    const findUnits = async () => {
        const {data} = await UnitService.findAll("limit=9");
        return data;
    }

    const {
        data: dataUnits,
        isLoading: isLoadingUnits,
        isError: isErrorUnits,
        error: errorUnits
    } = useQuery({
        queryKey: ["Findallunitsnine"],
        queryFn: findUnits,
        enabled: true
    })

    
    
    return {
        dataUnits,
        isLoadingUnits,
        isErrorUnits,
        errorUnits
    }
}

export default useUnit