"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Users,
  ClipboardList,
  Settings,
  BookOpenCheck,
  PlusCircle,
} from "lucide-react";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import { Button } from "./ui/button";

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/studenten", label: "Studenten", icon: Users },
  { href: "/beoordelen", label: "Beoordelen", icon: BookOpenCheck },
  { href: "/werkprocessen", label: "Werkprocessen", icon: ClipboardList },
  { href: "/instellingen", label: "Instellingen", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const isActive = (href: string) => {
    // Special case for /beoordelen to match its sub-paths
    if (href === "/beoordelen") {
      return pathname.startsWith("/beoordelen");
    }
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo className="h-7 w-auto" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Button asChild>
          <Link href="/beoordelen/eigen">
            <PlusCircle className="mr-2 h-4 w-4" />
            Nieuwe Beoordeling
          </Link>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
