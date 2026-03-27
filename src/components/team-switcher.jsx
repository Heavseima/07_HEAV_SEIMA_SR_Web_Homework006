import Link from "next/link";
import { SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";

export function TeamSwitcher({ teams }) {
  const team = teams[0];
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Link href={team.link}>
          <div className="flex gap-2.5 mt-6 mb-3 items-center">
            <div className="flex aspect-square size-9 p-2.5 items-center justify-center rounded-lg bg-logo-bg text-sidebar-primary-foreground">
              {team.logo}
            </div>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-black text-base">
                <span className="text-hrd-cyan">{team.name}</span>
                <span className="text-hrd-blue">{team.name2}</span>
              </span>
              <span className="truncate font-serrat font-extrabold text-xs space-x-1.5 text-sidebar-text">
                {team.plan}
              </span>
            </div>
          </div>
        </Link>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
