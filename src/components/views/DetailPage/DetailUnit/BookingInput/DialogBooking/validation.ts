import * as yup from 'yup'



export const validaitonBooking = yup.object({
    unitId: yup.number().required("unit id is required"),
    startAt: yup.string().required("start is required"),
    endAt: yup.string().required("end is required"),
    paymentType: yup.string().required("Payment type is required")
})