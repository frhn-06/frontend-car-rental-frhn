"use client"
import UnitService from "@/services/unitService";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

const useDetailUnit =  () => {
    const params = useParams()
    const id = params.id;

    const findUnitById = async () => {
        const {data} = await UnitService.findById(id as string);
        return data.data
    }

    const {
        data,
        isLoading,
        refetch,
        isRefetching,
        error,
        isError
    } = useQuery({
        queryKey: ["DetailUnitAdmin", id],
        queryFn: findUnitById,
        enabled: true
    });


    

    return {
        data,
        isLoading,
        refetch,
        isRefetching,
        error,
        isError
    }
}

export default useDetailUnit;