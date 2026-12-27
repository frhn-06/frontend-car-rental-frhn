import BookingService from "@/services/bookingService";
import { useQuery } from "@tanstack/react-query";

const useBooking = () => {


    const findMyBookings = async () => {
        const {data} = await BookingService.myBookings()

        return data;
    }

    
    const {
        data: dataMyBookings,
        isLoading: isLoadingMyBookings,
        isRefetching: isRefetchingMyBookings,
        refetch: refetchMyBookings,
        isError: isErrorMyBookings,
        error: errorMyBookings,
    } = useQuery({
        queryKey: ["findMyBookings"],
        queryFn: findMyBookings,
        enabled: true
    })

    
    return {
    
        dataMyBookings,
        isLoadingMyBookings,
        isRefetchingMyBookings,
        refetchMyBookings,
        isErrorMyBookings,
        errorMyBookings,
    }
}


export default useBooking