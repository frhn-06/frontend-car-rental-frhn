"use client"

import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";


const HeaderDashboard = () => {


  return (
    <div className="h-14 bg-primary-foreground p-4 flex items-center justify-between border border-b border-border">
      <SidebarTrigger className="h-8 w-8" />


      <div className="flex items-center gap-2">
        <Button 
          variant="ghost" 
          className="text-muted-foreground"
          onClick={() => signOut()}
        >
          <span className="text-sm">Logout</span>
          <LogOut />
        </Button>
      </div>
    </div>
  )
}

export default HeaderDashboard;