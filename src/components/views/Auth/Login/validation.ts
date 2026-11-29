import * as yup from 'yup'


const LoginValidation = yup.object({
    identifier: yup.string().required("Name or email is required"),
    password: yup.string().required("Password is required"),
})


export default LoginValidation