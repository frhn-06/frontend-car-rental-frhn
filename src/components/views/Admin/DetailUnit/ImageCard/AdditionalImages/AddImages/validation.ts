import * as yup from 'yup'

const AddImagesValidation = yup.mixed<File>().required("Image is required").test("Filesize", "Max size is 5mb", (value) => {
        if(!value) return false;
        return (value as File).size <= 5 * 1040 * 1040
    }).test('fileFormat', 'Format most a JPG, JPEG, atau PNG', (value) => {
        if(!value) return false;
        return ['image/jpg', 'image/jpeg', 'image/png'].includes((value as File).type)
    })

export const UnitAddImagesValidation = yup.object({
    images: yup.array().of(AddImagesValidation)
})

export type IUnitAddImageValidation = yup.InferType<typeof UnitAddImagesValidation>