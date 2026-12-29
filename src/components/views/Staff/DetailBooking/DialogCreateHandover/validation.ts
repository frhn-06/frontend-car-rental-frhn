import * as yup from 'yup'

export const handoverValidation = yup.object({
    driverName: 
        yup.string()
        .min(2, "Driver name most minimum 2 characters")
        .max(50, "Driver name most maximum 50 characters")
        .required("Driver name is required"),

    driverNik: yup.number()
        .positive("Driver NIK most be positive number")
        .min(999999999999999, "Driver NIK most be 16 digits")
        .max(10000000000000000, "Driver NIK most be 16 digits")
        .required("Driver NIK is required"),

    driverSimNumber: yup.number()
        .positive("Driver SIM number most be positive number")
        .required("Driver SIM number is required"),
})  