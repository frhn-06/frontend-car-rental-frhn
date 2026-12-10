"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"
import type { ISidebarItem } from "../sidebarItems";
import { cn } from "@/lib/utils";
import { Link, usePathname } from "@/i18n/navigation";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronRight } from "lucide-react";

type Props = {
  sidebarItem: ISidebarItem[];
  locale: "id" | "en"
}


const AppSidebar = (props: Props) => {
  const {
    sidebarItem,
    locale
  } = props;

  const {state} = useSidebar()

  const pathname = usePathname();

  
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16 bg-sidebar-primary" >
        <div className="flex items-center p-2">
          <div></div>
          {state === "expanded" && (
            <h1 className="font-bold text-sidebar-primary-foreground">
              Car Rental
            </h1>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-sidebar-primary text-primary">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-primary-foreground">
            Main
          </SidebarGroupLabel>

          <SidebarMenu className="gap-2">
            {/* {sidebarItem.map((item, i) => (
              <SidebarMenuItem key={i}>
                <Link href={item.href ?? ""}>
                  <SidebarMenuButton 
                    variant="outline" 
                    className={cn(
                      "text-sidebar-primary-foreground bg-sidebar-primary hover:text-primary-foreground hover:bg-sidebar-primary-foreground/30 cursor-pointer active:bg-primary", {
                        "bg-sidebar-accent text-primary hover:text-primary-foreground" : pathname.startsWith(item.href ?? "")
                      }
                    )}
                  >
                    {item.icon}
                    <span>
                      {item.text}
                    </span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))} */}

            {sidebarItem.map((item : ISidebarItem, i) => {
              if (item.type === "item") {
                return (
                  <SidebarMenuItem key={i}>
                    <Link href={item.href}>
                      <SidebarMenuButton
                        variant="outline"
                        className={cn(
                          "text-sidebar-primary-foreground bg-sidebar-primary hover:text-primary-foreground hover:bg-sidebar-primary-foreground/30 cursor-pointer",
                          {
                            "bg-sidebar-accent text-primary":
                              pathname.startsWith(item.href),
                          }
                        )}
                      >
                        {item.icon}
                        <span>{item.text}</span>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                );
              }

              const isSubActive = item.items.some((sub) =>
                pathname.startsWith(`/${locale}${sub.href}`)
              );


              return (
                <Collapsible
                  key={i}
                  defaultOpen={isSubActive}
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger
                      render={
                        <SidebarMenuButton
                          variant="outline"
                          className={cn(
                            "text-sidebar-primary-foreground bg-sidebar-primary hover:text-primary-foreground hover:bg-sidebar-primary-foreground/30 cursor-pointer",
                            {
                              "bg-sidebar-accent text-primary": isSubActive,
                            }
                          )}
                        >
                          {item.icon}
                          <span>{item.text}</span>
                          <ChevronRight className="ml-auto transition-transform duration-200 group-data-panel-open/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      }
                    />

                    <CollapsibleContent>
                      <SidebarMenuSub className="mt-1">
                        {item.items.map((sub, index) => (
                          <SidebarMenuSubItem key={index}>
                            <SidebarMenuSubButton
                              render={
                                <Link 
                                  href={sub.href} 
                                  className={cn(
                                    "text-sidebar-primary-foreground bg-sidebar-primary hover:text-primary-foreground hover:bg-sidebar-primary-foreground/30 cursor-pointer border border-primary-foreground",
                                    {
                                      "bg-sidebar-accent text-primary":
                                        pathname.startsWith(sub.href),
                                    }
                                  )}  
                                />
                              }
                              isActive={pathname.startsWith(sub.href)}
                            >
                              <span>{sub.text}</span>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              );
            })}

          </SidebarMenu>
        </SidebarGroup>
        {/* <SidebarGroup /> */}
      </SidebarContent>


      <SidebarFooter className="bg-sidebar-primary" />
    </Sidebar>
  )
}

export default AppSidebar;