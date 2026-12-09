"use client"

import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import UnitService from "@/services/unitService";
import { useQuery } from "@tanstack/react-query";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;

const useUnavailableUnit =  () => {
   
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    
    const page = Number(searchParams.get("page")) || DEFAULT_PAGE;
    const limit = Number(searchParams.get("limit")) || DEFAULT_LIMIT;
    
    
    const setQuery = () => {
        const params = new URLSearchParams(searchParams.toString());
    
        params.set("page", String(page));
        params.set("limit", String(limit));
    
        const queryString = params.toString();
    
        const currentQuery = searchParams.toString();
    
        if (queryString !== currentQuery) {
            router.replace(
                queryString ? `${pathname}?${queryString}` : pathname,
                { scroll: false }
            );
        }
    };


    const findUnavailableUnit = async () => {
        const {data} = await UnitService.findAllAdminNonActive();
        return data
    }

    const {
        data,
        isLoading,
        refetch,
        isRefetching,
        error,
        isError
    } = useQuery({
        queryKey: ["UnavailableUnit", page, limit],
        queryFn: findUnavailableUnit,
        enabled: !!page && !!limit
    });





    const handleSelectPagination = (value: number) => {
        const params = new URLSearchParams(searchParams.toString());

        params.set("page", String(value));

        router.replace(
            params.toString() ? `${pathname}?${params.toString()}` : pathname,
            { scroll: false }
        )
    }

    


    const handleSelectLimit = (value: number) => {
        const params = new URLSearchParams(searchParams.toString());
    
        params.set("limit", String(value));
        params.set("page", String(DEFAULT_PAGE));
    
        router.replace(
            params.toString() ? `${pathname}?${params.toString()}` : pathname,
            { scroll: false }
        )
    }

    return {
        data,
        isLoading,
        refetch,
        isRefetching,
        error,
        isError,

        page,
        limit,
        setQuery,

        handleSelectLimit,
        handleSelectPagination
    }
}

export default useUnavailableUnit;