import API from "@/libs/axios";
import endpoint from "./endpoint";
import { IBookingPayload, IReadyPayloadAvailableChecking } from "@/types/booking";

const BookingService = {
    create: (payload: IBookingPayload) => API.post(`${endpoint.BOOKING}`, payload),

    availableChecking: (payload: IReadyPayloadAvailableChecking) => API.post(`${endpoint.BOOKING}/available-checking`, payload),

    myNewBookings: () => API.get(`${endpoint.BOOKING}/my-new-booking`), 

    myHistoryBookings: () => API.get(`${endpoint.BOOKING}/my-history-booking`), 

    myBookings: () => API.get(`${endpoint.BOOKING}/my-booking`), 

    cancel: (id: number) => API.patch(`${endpoint.BOOKING}/cancel/${id}`), 

    findByBookingCode: (code: string) => API.get(`${endpoint.BOOKING}/find-by-booking-code/${code}`), 
}
export default BookingService