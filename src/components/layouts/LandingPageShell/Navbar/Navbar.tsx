"use client"

import NavbarToggleC from "@/components/customUi/NavbarToggleC";
import { Link } from "@/i18n/navigation";
import { cls } from "@/utils/cls";
import { useEffect, useState } from "react";
import { listNavbar } from "./listNavbar";
import LanguageToggleC from "@/components/customUi/LanguageToggleC";
import { IUser } from "@/types/user";
import { ClipboardList } from "lucide-react";

type Props = {
  locale: "id" | "en";
  user: IUser | null
}
const Navbar = (props: Props) => {
  const {
    locale,
    user
  } = props;

  // const { data: session, status } = useSession();

  const [openNavbar, setOpenNavbar] = useState(false)

  const [isScrollActive, setScrollActive] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      const patokan = window.scrollY;
      if(patokan > 20) {
        setScrollActive(true);
      } else {
        setScrollActive(false);
      }
    })

    return () => {
      window.removeEventListener("scroll", () => {})
    }
  },[])

  const roleLink = user?.role.toLowerCase()

  return (
    <div className="relative">

      {/* navbar statis */}
      <div className={
        cls("absolute z-8 left-1/2 -translate-x-1/2 w-full max-w-6xl px-4 rounded-b-xl", {
          "translate-y-0 opacity-100": !isScrollActive,
          "-translate-y-full opacity-0": isScrollActive
        })
        }
      >
        <div className="flex items-center justify-between">
          <div className="py-2">
            <div className="bg-black w-20 h-9">
              {/* logo */}
            </div>
          </div>


          <div className="hidden md:flex gap-4 items-center">
            {listNavbar(locale).map((nav, i) => (
              <Link 
                key={i}
                href={`${nav.href}`}
                className="text-xs md:text-sm text-primary font-medium"
              >
                {nav.label}
              </Link>
            ))}
          </div>

          <div className="flex gap-3 items-center">
            <LanguageToggleC 
              locale={locale}
              type="static"
              className="hidden md:flex"
            />
            {user !== null ? (
              <>
                <Link 
                  href={`/dashboard`}
                  className="text-xs md:text-sm px-3 py-1 rounded-lg bg-primary text-primary-foreground"
                >
                  Dashboard
                </Link>
              
                <Link
                  href={`/${roleLink}/booking`}
                  className="text-primary"
                >
                  <ClipboardList />
                </Link>

              </>
            ):(
              <div className="hidden md:flex gap-1 items-center">
                <Link
                  href={`/login`}
                  className="text-xs md:text-sm px-3 py-1 rounded-lg bg-primary text-primary-foreground"
                >
                  {locale === "id" ? "Masuk" : "Sign In"}
                </Link>
                <Link
                  href={`/register`}
                  className="text-xs md:text-sm px-3 py-1 rounded-lg bg-primary text-primary-foreground"
                >
                  {locale === "id" ? "Daftar" : "Sign Up"}
                </Link>
              </div>              
            )}

            <NavbarToggleC
              onOpen={setOpenNavbar}
              isScroll={isScrollActive}
            />
          </div>
        </div>
      </div>

      

      {/* navbar scroll */}
      <div className={cls("fixed z-9 left-1/2 -translate-x-1/2 w-full max-w-6xl px-2 transition duration-500", {
            "-translate-y-full opacity-0": !isScrollActive,
            "translate-y-2 opacity-100": isScrollActive
          })
        }
      >
        <div className="bg-white px-4 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div className="py-2">
              <div className="bg-black w-20 h-9">
                {/* logo */}
              </div>
            </div>


            <div className="hidden md:flex gap-4 items-center">
              {listNavbar(locale).map((nav, i) => (
                <Link 
                  key={i}
                  href={`${nav.href}`}
                  className="text-xs md:text-sm text-muted-foreground font-medium"
                >
                  {nav.label}
                </Link>
              ))}
            </div>

            <div className="flex gap-3 items-center">
              <LanguageToggleC 
                locale={locale}
                type="scroll"
                className="hidden md:flex"
              />
              {user !== null ? (
                <>
                  <Link 
                    href={`/dashboard`}
                    className="text-xs md:text-sm px-3 py-1 rounded-lg bg-primary text-primary-foreground"
                  >
                    Dashboard
                  </Link>
                
                  <Link
                    href={`/${roleLink}/booking`}
                    className="text-primary"
                  >
                    <ClipboardList />
                  </Link>

                </>
              ):(
                <div className="hidden md:flex gap-1 items-center">
                  <Link
                    href={`/login`}
                    className="text-xs md:text-sm px-3 py-1 rounded-lg bg-foreground text-primary-foreground"
                  >
                    {locale === "id" ? "Masuk" : "Sign In"}
                  </Link>
                  <Link
                    href={`/register`}
                    className="text-xs md:text-sm px-3 py-1 rounded-lg bg-foreground text-primary-foreground"
                  >
                    {locale === "id" ? "Daftar" : "Sign Up"}
                  </Link>
                </div>
              )}

              <NavbarToggleC
                onOpen={setOpenNavbar}
                isScroll={isScrollActive}
              />
            </div>
          </div>
        </div>
      </div>




      {/* navbar mobile */}
      <div 
        className={cls("block md:hidden fixed z-11 top-0 h-full w-5/6 bg-primary p-2 transition-transform duration-300", {
          "-translate-x-full" : !openNavbar,
          "translate-x-0" : openNavbar
        })}
      >
        <div className="h-12 bg-black">
          {/* logo */}
        </div>

        <div className="flex flex-col gap-1 my-4">
          {listNavbar(locale).map((nav, i) => (
            <Link 
              key={i}
              href={`${nav.href}`}
              className="text-xs md:text-sm text-primary-foreground font-medium px-2 py-1 rounded-md hover:bg-foreground/10"
            >
              {nav.label}
            </Link>
          ))}
        
        </div>

        {user !== null ? (
          <>
            <Link 
              href={`/dashboard`}
              className="text-xs md:text-sm px-3 py-1 rounded-lg bg-primary text-primary-foreground"
            >
              Dashboard
            </Link>
                  
            <Link
              href={`/${roleLink}/booking`}
              className="text-primary"
            >
              <ClipboardList />
            </Link>
          </>
        ):(
          <div className="flex flex-col gap-1">
            <Link
              href={`/login`}
              className="text-center text-xs md:text-sm px-3 py-1 rounded-sm bg-foreground text-primary-foreground"
            >
              {locale === "id" ? "Masuk" : "Sign In"}
            </Link>
            <Link
              href={`/register`}
              className="text-center text-xs md:text-sm px-3 py-1 rounded-sm bg-foreground text-primary-foreground"
            >
              {locale === "id" ? "Daftar" : "Sign Up"}
            </Link>
          </div>
        )}
      </div>

      <div 
        className={cls("block md:hidden fixed z-10 top-0 h-full w-full backdrop-blur-xs bg-foreground/20", {
          "hidden" : !openNavbar,
          "flex" : openNavbar
        })}
        onClick={() => setOpenNavbar(false)}
      />
    </div>
  )
}

export default Navbar;