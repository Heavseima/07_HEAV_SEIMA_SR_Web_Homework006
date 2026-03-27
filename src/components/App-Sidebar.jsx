import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { ShoppingBag, LayoutDashboard, Users, BookOpen, Settings} from 'lucide-react';

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "HRD",
      name2: " SHOP",
      logo: <ShoppingBag/>,
      plan: "ADMIN V2.0",
      link: "/"
    }
  ],
  navMain: [
    {
      title: "Products",
      url: "/products",
      icon: <LayoutDashboard/>,
      isActive: true,
    },
    {
      title: "Customer",
      url: "/customers",
      icon: <Users/>
    },
    {
      title: "Categories",
      url: "/categories",
      icon: <BookOpen/>
    },
    {
      title: "Settings",
      url: "/settings",
      icon: <Settings/>
    },
  ],
}

export function AppSidebar({
  ...props
}) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <div className="mb-3 ml-6 font-bold text-red-500">Sign Out</div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
