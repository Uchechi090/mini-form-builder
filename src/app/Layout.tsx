import { Outlet } from "react-router-dom"

import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"

const Layout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="p-0 w-full">
        <Outlet />
      </main>
    </SidebarProvider>
  )
}

export default Layout