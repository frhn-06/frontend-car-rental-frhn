import API from "@/libs/axios";
import endpoint from "./endpoint";
import { IBookingPayload, IReadyPayloadAvailableChecking } from "@/types/booking";

const BookingService = {
    create: (payload: IBookingPayload) => API.post(`${endpoint.BOOKING}`, payload),

    availableChecking: (payload: IReadyPayloadAvailableChecking) => API.post(`${endpoint.BOOKING}/available-checking`, payload)
}
export default BookingService