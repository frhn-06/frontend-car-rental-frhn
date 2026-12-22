import * as yup from 'yup'

export const validaitonBooking = yup.object({
    unitId: yup.number().required("unit id is required"),
    startAt: yup.string().required("start is required"),
    endAt: yup.string().required("end is required"),
    paymentType: yup.string().required("Payment type is required")
})

export const validaitonAvailableChecking = yup.object({
    startDate: yup.date().required("Start date is required"),
    startTime: yup.string().required("Start time is required"),
    endDate: yup.date().required("End date is required"),
    endTime: yup.string().required("End time is required"),
})

export type IAvailableCheckingDTO = yup.InferType<typeof validaitonAvailableChecking>