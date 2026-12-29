import API from "@/libs/axios";
import endpoint from "./endpoint";
import { IBookingHandoverPayload, IBookingPayload, IReadyPayloadAvailableChecking } from "@/types/booking";

const BookingService = {
    create: (payload: IBookingPayload) => API.post(`${endpoint.BOOKING}`, payload),

    availableChecking: (payload: IReadyPayloadAvailableChecking) => API.post(`${endpoint.BOOKING}/available-checking`, payload),

    myNewBookings: () => API.get(`${endpoint.BOOKING}/my-new-booking`), 

    myHistoryBookings: () => API.get(`${endpoint.BOOKING}/my-history-booking`), 

    myBookings: () => API.get(`${endpoint.BOOKING}/my-booking`), 

    cancel: (id: number) => API.patch(`${endpoint.BOOKING}/cancel/${id}`), 

    findByBookingCode: (code: string) => API.get(`${endpoint.BOOKING}/find-by-booking-code/${code}`),

    staffFindAll: (params?: string) => API.get(`${endpoint.BOOKING}/staff-find-all${params && `?${params}`}`),

    onGoing: (id: number) => API.get(`${endpoint.BOOKING}/on-going/${id}`),

    completed: (id: number) => API.get(`${endpoint.BOOKING}/completed/${id}`),

    createHandover: (bookingCode: string, payload: IBookingHandoverPayload) => API.post(`${endpoint.BOOKING}/handover/${bookingCode}`, payload)
}
export default BookingService