import API from "@/libs/axios";
import endpoint from "./endpoint";
import { IRemoveOneImage, IUnitDiscont, IUnitStatus, IUnitUpdate } from "@/types/unit";

const UnitService = {
    create: (form: FormData) => API.post(`${endpoint.UNIT}`, form),

    findAll: (params?: string) => API.get(`${endpoint.UNIT}/find-all${params && `?${params}`}`),

    findAllAdmin: (params: string) => API.get(`${endpoint.UNIT}/find-all-admin?${params}`),

    findAllAdminNonActive: () => API.get(`${endpoint.UNIT}/find-all-admin-nonactive`),

    findById: (id: string) => API.get(`${endpoint.UNIT}/find-one/${id}`),

    findBySlug: (slug: string) => API.get(`${endpoint.UNIT}/find-by-slug/${slug}`),

    updateInfo: (id:string, payload: IUnitUpdate) => API.patch(`${endpoint.UNIT}/update-info/${id}`, payload),

    updateImage: (id: string, form: FormData) => API.patch(`${endpoint.UNIT}/update-image/${id}`, form),

    removeOneOfImages: (id: string, payload: IRemoveOneImage) => API.delete(`${endpoint.UNIT}/remove-one-of-images/${id}`, {
        data: payload
    }),

    addImages: (id: string, form: FormData) => API.post(`${endpoint.UNIT}/add-images/${id}`, form),

    updateStatus: (id: string, payload: IUnitStatus) => API.patch(`${endpoint.UNIT}/update-status/${id}`, payload),

    updateDiscount: (id: string, payload: IUnitDiscont) => API.patch(`${endpoint.UNIT}/update-discount/${id}`, payload),

    clearDiscount: (id: string) => API.patch(`${endpoint.UNIT}/clear-discount/${id}`), 

    delete: (id: string) => API.delete(`${endpoint.UNIT}/delete/${id}`),

    activate: (id: string, payload: IUnitStatus) => API.patch(`${endpoint.UNIT}/update-status/${id}`, payload)
}

export default UnitService;