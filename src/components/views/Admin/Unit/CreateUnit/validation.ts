import * as yup from 'yup'

const validateImage = yup.mixed<File>().required("Image is required").test("Filesize", "Max size is 5mb", (value) => {
        if(!value) return false;
        return (value as File).size <= 5 * 1040 * 1040
    }).test('fileFormat', 'Format most a JPG, JPEG, atau PNG', (value) => {
        if(!value) return false;
        return ['image/jpg', 'image/jpeg', 'image/png'].includes((value as File).type)
    })

export const UnitValidation = yup.object({
    name: yup.string().required("Unit name is required"),
    model: yup.string().required("Unit model is required"),
    brand: yup.string().required("Unit brand is required"),
    year: yup.number().positive("Value most be a positive number").min(1000, "Year isnt valid").max(9999, "Year isnt valid").required("Unit year is required"),
    plat: yup.string().required("Unit plat is required"),
    color: yup.string().required("Unit color is required"),
    seatCapacity: yup.number().positive("Value most be a positive number").required("Unit capacity is required"),
    dailyRate: yup.number().positive("Value most be a positive number").required("Unit daily rate is required"),
    category: yup.string().required("Unit category rate is required"),
    transmission: yup.string().required("Unit transmission is required"),
    fuelType: yup.string().required("Unit fuel type is required"),
    image: validateImage,
    images: yup.array().of(validateImage)
})

export type IUnitValidation = yup.InferType<typeof UnitValidation>