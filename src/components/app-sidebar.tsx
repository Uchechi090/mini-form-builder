import { FileText } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { routes } from "@/routes";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export const AppSidebar = () => {
  const location = useLocation();

  return (
    <Sidebar>
      <SidebarContent className="py-7 bg-slate-950 text-white">
        <SidebarGroup>
          <SidebarHeader className="flex flex-row pb-6">
            <FileText style={{ color: "royalblue" }} />
            Form Builder
          </SidebarHeader>
          <SidebarGroupContent>
            <SidebarMenu>
              {routes.filter(item => !!item.menu?.label).map((item) => (
                <SidebarMenuItem key={item.menu?.label}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.path}>
                    <Link to={item.path ?? '#'}>
                      <span>{item.menu?.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location.pathname === "/profile"}>
                  <Link to="/profile">My Profile</Link>
                </SidebarMenuButton>
                <SidebarMenuButton className="pl-2 -my-2 cursor-pointer text-2 text-gray-400 font-thin hover:bg-transparent hover:text-white">
                  Logout
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
