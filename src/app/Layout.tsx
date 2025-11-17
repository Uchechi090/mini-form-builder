import { Outlet } from "react-router-dom"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"

// const Layout = ({ children }: { children: React.ReactNode }) => {
const Layout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="p-0">
        {/* <SidebarTrigger /> */}
        {/* {children} */}
        <Outlet />
      </main>
    </SidebarProvider>
  )
}

export default Layout