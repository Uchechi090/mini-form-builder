import { FileText } from "lucide-react";
import { Link } from "react-router-dom";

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

const items = [
  {
    title: "My Forms",
    url: "#",
  },
  {
    title: "Analytics",
    url: "#",
  },
  {
    title: "Knowledge Base",
    url: "#",
  },
  {
    title: "Help & Support",
    url: "#",
  },
];

export const AppSidebar = () => {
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
              {routes.map((item) => (
                <SidebarMenuItem key={item.menu?.label}>
                  <SidebarMenuButton asChild>
                    {/* <a href={item.url}>
                      <span>{item.title}</span>
                    </a> */}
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
                <SidebarMenuButton asChild>
                  <a href="#">My Profile</a>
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
