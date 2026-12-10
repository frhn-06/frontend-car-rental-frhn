"use client"
import StaffService from "@/services/staffService";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

const useDetailActiveStaff =  () => {
    const params = useParams()
    const id = params.id;

    const findStaffById = async () => {
        const {data} = await StaffService.findOne(id as string);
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
        queryKey: ["DetailActiveStaff", id],
        queryFn: findStaffById,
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

export default useDetailActiveStaff;