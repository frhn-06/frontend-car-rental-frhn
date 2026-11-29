import Register from "@/components/views/Auth/Register";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up | Car Rental",
  description: "Sign Up to car rental application ",
};


const PageRegister = () => {
  return (
    <Register />
  )
}

export default PageRegister;