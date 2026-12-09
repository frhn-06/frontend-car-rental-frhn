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
  useSidebar,
} from "@/components/ui/sidebar"
import type { ISidebarItem } from "../sidebarItems";
import { cn } from "@/lib/utils";
import { Link, usePathname } from "@/i18n/navigation";

type Props = {
  sidebarItem: ISidebarItem[]
}


const AppSidebar = (props: Props) => {
  const {
    sidebarItem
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
            {sidebarItem.map((item, i) => (
              <SidebarMenuItem key={i}>
                <Link href={item.href}>
                  <SidebarMenuButton 
                    variant="outline" 
                    className={cn(
                      "text-sidebar-primary-foreground bg-sidebar-primary hover:text-primary-foreground hover:bg-sidebar-primary-foreground/30 cursor-pointer active:bg-primary", {
                        "bg-sidebar-accent text-primary hover:text-primary-foreground" : pathname.startsWith(item.href)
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
            ))}
          </SidebarMenu>
        </SidebarGroup>
        {/* <SidebarGroup /> */}
      </SidebarContent>


      <SidebarFooter className="bg-sidebar-primary" />
    </Sidebar>
  )
}

export default AppSidebar;