import API from "@/libs/axios";
import { IOrderPayload, IReadyPayloadAvailableChecking } from "@/types/order";
import endpoint from "./endpoint";

const OrderService = {
    create: (payload: IOrderPayload) => API.post(`${endpoint.ORDER}`, payload),

    availableChecking: (payload: IReadyPayloadAvailableChecking) => API.post(`${endpoint.ORDER}/available-checking`, payload)
}
export default OrderService