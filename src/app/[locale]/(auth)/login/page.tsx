import Login from "@/components/views/Auth/Login";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | Car Rental",
  description: "Sign In to car rental application ",
};

const PageLogin = () => {
  return (
    <Login />
  )
}

export default PageLogin;