import API from "@/libs/axios";
import { IStaffPayload, IStaffUpdateInfoPayload } from "@/types/staff";
import endpoint from "./endpoint";

const StaffService = {
    create: (payload: IStaffPayload) => API.post(`${endpoint.STAFF}`, payload),

    findAllActive: (params: string) => API.get(`${endpoint.STAFF}/find-all-active?${params}`),

    findAllNonActive: (params: string) => API.get(`${endpoint.STAFF}/find-all-nonactive?${params}`),

    findOne: (id: string) => API.get(`${endpoint.STAFF}/find-one/${id}`),

    updateInfo: (id: string, payload: IStaffUpdateInfoPayload) => API.patch(`${endpoint.STAFF}/update-info/${id}`, payload),

    deactivate: (id: string) => API.patch(`${endpoint.STAFF}/unactivate/${id}`),

    activate: (id: string) => API.patch(`${endpoint.STAFF}/activate/${id}`),

    delete: (id: string) => API.delete(`${endpoint.STAFF}/delete/${id}`),
}

export default StaffService