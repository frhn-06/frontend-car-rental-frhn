import useDebaunce from "@/hooks/useDebaunce";
import { usePathname, useRouter } from "@/i18n/navigation";
import BookingService from "@/services/bookingService";
import { BookingStatus } from "@/types/booking";
import { DEFAULT_LIMIT, DEFAULT_PAGE } from "@/utils/template";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

const useBooking = () => {
    const {debaunce} = useDebaunce();


    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const currentPage = Number(searchParams.get("page")) || DEFAULT_PAGE;
    const currentLimit = Number(searchParams.get("limit")) || DEFAULT_LIMIT;
    const currentCode = searchParams.get("code") || "";
    const currentStatus = searchParams.get("status") || "";
    const currentPayment = searchParams.get("payment") || ""

    const setQeury = () => {
        const params = new URLSearchParams(searchParams.toString());
        
        params.set("page", String(currentPage))
        params.set("limit", String(currentLimit))

        if(currentCode) {
            params.set("code", currentCode)
        } else {
            params.delete("code")
        }

        if(currentStatus) {
            params.set("status", currentStatus) 
        } else {
            params.delete("status")
        }

        if(currentPayment) {
            params.set("payment", currentPayment)
        } else {
            params.delete("payment")
        }

        const oldParams = searchParams.toString();
        const newParams = params.toString();

        if(newParams !== oldParams) {
            router.replace(newParams ? `${pathname}?${newParams}` : pathname, {
                scroll: false
            })
        }
    }


    const StaffFindAllBoking = async () => {
        let params : string = `page=${currentPage}&limit=${currentLimit}`;
        if(currentStatus) params += `&status=${currentStatus}`
        if(currentPayment) params += `&payment=${currentPayment}`
        if(currentCode) params += `&code=${currentCode}`

        const {data} = await BookingService.staffFindAll(params)

        return data;
    }

    
    const {
        data: dataStaffFindAllBooking,
        isLoading: isLoadingStaffFindAllBooking,
        isRefetching: isRefetchingStaffFindAllBooking,
        refetch: refetchStaffFindAllBooking,
        isError: isErrorStaffFindAllBooking,
        error: errorStaffFindAllBooking,
    } = useQuery({
        queryKey: ["StaffFindAllBoking", currentPage, currentLimit, currentCode, currentStatus, currentPayment],
        queryFn: StaffFindAllBoking,
        enabled: !!currentPage && !!currentLimit
    })



    
    


    const handleSelectPagination = (value: number) => {
        const params = new URLSearchParams(searchParams.toString());

        params.set("page", String(value));

        router.replace(
            params.toString() ? `${pathname}?${params.toString()}` : pathname,
            { scroll: false }
        )
    }


    const handleSearchCode = (code: string) => {
        debaunce(() => {
            const params = new URLSearchParams(searchParams.toString());
        
            params.set("code", code);
            params.set("page", String(DEFAULT_PAGE));
        
            const queryString = params.toString();
    
            router.replace(
                queryString ? `${pathname}?${queryString}` : pathname,
                { scroll: false }
            );
        }, 500);
    }

    const handleClearSearchCode = () => {
        const params = new URLSearchParams(searchParams.toString());

        params.delete("code");
        params.set("page", String(DEFAULT_PAGE));

        router.replace(
            params.toString() ? `${pathname}?${params.toString()}` : pathname,
            { scroll: false }
        );
    };

    const handleSelectStatus = (status: string) => {
        const params = new URLSearchParams(searchParams.toString());
    
        if(status === "all") {
            params.delete("status");
        } else {
            params.set("status", status);
        }
        params.set("page", String(DEFAULT_PAGE));
    
        router.replace(
            params.toString() ? `${pathname}?${params.toString()}` : pathname,
            { scroll: false }
        );
    };


    const handleSelectPayment = (payment: string) => {
        const params = new URLSearchParams(searchParams.toString());
    
        if(payment === "all") {
            params.delete("payment");
        } else {
            params.set("payment", payment);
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
    
        dataStaffFindAllBooking,
        isLoadingStaffFindAllBooking,
        isRefetchingStaffFindAllBooking,
        refetchStaffFindAllBooking,
        isErrorStaffFindAllBooking,
        errorStaffFindAllBooking,

        setQeury,

        currentPage,
        currentLimit,
        currentStatus,
        currentCode,
        currentPayment,

        handleSelectPagination,
        handleSearchCode,
        handleClearSearchCode,
        handleSelectLimit,
        handleSelectStatus,
        handleSelectPayment
    }
}


export default useBooking