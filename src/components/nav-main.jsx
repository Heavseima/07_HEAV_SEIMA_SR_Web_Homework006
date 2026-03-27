"use client"

import { Collapsible, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavMain({ items }) {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      <SidebarGroupLabel
        className={
          "uppercase text-sidebar-text text-xs font-extrabold mb-1 font-serrat tracking-widest"
        }
      >
        main menu
      </SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible
            key={item.title}
            defaultOpen={item.isActive}
            className="group/collapsible"
            render={<SidebarMenuItem />}
          >
            <Link href={item.url}>
              <CollapsibleTrigger
                render={
                  <SidebarMenuButton
                    tooltip={item.title}
                    className={pathname === item.url ? "bg-logo-bg text-white hover:bg-[#70E5FF]" : "hover:bg-[#B2F2FF]"}
                  />
                }
              >
                <span className={`text-hrd-cyan mr-1 ${pathname === item.url ? "text-white" : ""}`}>{item.icon}</span>
                <span className={`font-semibold text-base ${pathname === item.url ? "text-white" : "text-sidebar-muted"}`}>{item.title}</span>
              </CollapsibleTrigger>
            </Link>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
