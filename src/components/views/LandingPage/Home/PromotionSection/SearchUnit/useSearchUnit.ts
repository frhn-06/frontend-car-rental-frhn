"use client"
import useDebaunce from "@/hooks/useDebaunce"
import { usePathname, useRouter } from "@/i18n/navigation"
import UnitService from "@/services/unitService"
import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "next/navigation"
import { useRef } from "react"

const useSearchUnit = () => {
    const {debaunce} = useDebaunce();

    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams();

    const paramSearch = new URLSearchParams(searchParams.toString()).get("search")
    
    const isFirstRender = useRef(true);

    const setFirstUrlRender = () => {
        if (!isFirstRender.current) return;

        isFirstRender.current = false;

        if (paramSearch) {
            const params = new URLSearchParams(searchParams.toString());

            params.delete("search");

            const queryString = params.toString();

            router.replace(
                queryString ? `${pathname}?${queryString}` : pathname,
                { scroll: false }
            );
        }
    };
    const findUnitSearch = async() => {
        let params = `limit=5`;
        if(paramSearch) params += `&search=${paramSearch}`;

        const {data} = await UnitService.findAll(params);
        return data
    }

    const {
        data: dataUnitsSearched,
        isLoading: isLoadingUnitsSearched,
        isError: isErrorUnitsSearched,
        error: errorUnitsSearched
    } = useQuery({
        queryKey: ["Units-in-search", paramSearch],
        queryFn: findUnitSearch,
        enabled: !!paramSearch
    })


    const handleSearch = (search: string) => {
        debaunce(() => {
            const params = new URLSearchParams(searchParams.toString());
        
            params.set("search", search);
        
            const queryString = params.toString();
    
            router.replace(
                queryString ? `${pathname}?${queryString}` : pathname,
                { scroll: false }
            );
        }, 500);
    }

    const handleClearSearch = () => {
        debaunce(() => {
            const params = new URLSearchParams(searchParams.toString());
        
            params.delete("search");
        
            const queryString = params.toString();
    
            router.replace(
                queryString ? `${pathname}?${queryString}` : pathname,
                { scroll: false }
            );
        }, 100)
    }

    return {
        dataUnitsSearched,
        isLoadingUnitsSearched,
        isErrorUnitsSearched,
        errorUnitsSearched,

        searchParams,
        setFirstUrlRender,

        handleSearch,
        handleClearSearch
    }
}

export default useSearchUnit