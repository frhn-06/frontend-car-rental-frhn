"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import UnitService from "@/services/unitService";
import { useQuery } from "@tanstack/react-query";
import useDebaunce from "@/hooks/useDebaunce";
import { DEFAULT_LIMIT, DEFAULT_PAGE } from "@/utils/template";


const useInit = () => {
    const {debaunce} = useDebaunce();


    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const page = Number(searchParams.get("page")) || DEFAULT_PAGE;
    const limit = Number(searchParams.get("limit")) || DEFAULT_LIMIT;
    const search = searchParams.get("search") || "";

    const discountParam = searchParams.get("discount");
    const discount =
        discountParam === "true"
        ? true
        : discountParam === "false"
            ? false
            : undefined;

    const setQuery = () => {
        const params = new URLSearchParams(searchParams.toString());

        params.set("page", String(page));
        params.set("limit", String(limit));

        if (search) {
            params.set("search", search);
        } else {
            params.delete("search");
        }

        if (discount !== undefined) {
            params.set("discount", String(discount));
        } else {
            params.delete("discount");
        }

        const queryString = params.toString();

        const currentQuery = searchParams.toString();

        if (queryString !== currentQuery) {
            router.replace(
                queryString ? `${pathname}?${queryString}` : pathname,
                { scroll: false }
            );
        }
    };


    const FindAllUnitAdmin = async () => {
        const params = new URLSearchParams(searchParams.toString());

        params.set("page", String(page));
        params.set("limit", String(limit));
        if (search) {
            params.set("search", search);
        } else {
            params.delete("search");
        }
        if (discount !== undefined) {
            params.set("discount", String(discount));
        } else {
            params.delete("discount");
        }

        const {data} = await UnitService.findAllAdmin(params.toString());

        return data;
    }

    
    const {
        data,
        isLoading,
        isRefetching,
        refetch,
        isError,
        error,
    } = useQuery({
        queryKey: ["findAllUnitAdmin", page, limit, search, discount],
        queryFn: FindAllUnitAdmin,
        enabled: !!page && !!limit,
    })




    const handleSelectPagination = (value: number) => {
        const params = new URLSearchParams(searchParams.toString());

        params.set("page", String(value));

        router.replace(
            params.toString() ? `${pathname}?${params.toString()}` : pathname,
            { scroll: false }
        )
    }




    const handleSearch = (search: string) => {
        debaunce(() => {
            const params = new URLSearchParams(searchParams.toString());
    
            params.set("search", search);
            params.set("page", String(DEFAULT_PAGE));
    
            const queryString = params.toString();

            router.replace(
                queryString ? `${pathname}?${queryString}` : pathname,
                { scroll: false }
            );
        }, 500);
    }


    const clearSearch = () => {
        const params = new URLSearchParams(searchParams.toString());

        params.delete("search");
        params.set("page", String(DEFAULT_PAGE));

        router.replace(
            params.toString() ? `${pathname}?${params.toString()}` : pathname,
            { scroll: false }
        );
    };



    const handleSelectDiscount = (discount: "all" | "true" | "false") => {
        const params = new URLSearchParams(searchParams.toString());

        if(discount === "all") {
            params.delete("discount");
        } else {
            params.set("discount", discount);
        }
        params.set("page", String(DEFAULT_PAGE));

        router.replace(
            params.toString() ? `${pathname}?${params.toString()}` : pathname,
            { scroll: false }
        );
    };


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
        page,
        limit,
        search,
        discount,

        setQuery,

        data,
        isLoading,
        isRefetching,
        refetch,
        isError,
        error,

        handleSearch,
        clearSearch,
        handleSelectDiscount,
        handleSelectLimit,
        handleSelectPagination
    };
};

export default useInit;