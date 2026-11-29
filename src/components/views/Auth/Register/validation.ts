import * as yup from 'yup'


const RegisterValidation = yup.object({
    name: yup.string()
        .min(2, "Input name has minimum 2 characters")
        .max(100, "Input name han maximum 100 characters")
        .required("Name is required"),
    email: yup.string().email("Invalid email input").required("Email is required"),
    phone: yup.string(),
    password: yup.string().required("Password is required"),
    confirmPassword: yup.string().required("Confirmation password is required")
})


export default RegisterValidation