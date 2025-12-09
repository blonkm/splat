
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
  FileText,
  MessageSquare,
  Info,
  ServerCog,
  Beaker,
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
import { Button } from "./ui/button";
import { useUser } from "@/firebase";
import { useActiveUser } from "@/context/active-user-context";
import { useEffect, useState } from "react";
import Image from "next/image";

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/studenten", label: "Studenten", icon: Users },
  { href: "/beoordelen", label: "Beoordelen", icon: BookOpenCheck },
  { href: "/werkprocessen", label: "Werkprocessen", icon: ClipboardList },
  { href: "/bestanden", label: "Bestanden", icon: FileText },
  { href: "/feedback", label: "Feedback", icon: MessageSquare },
];

const secondaryMenuItems = [
    { href: "/info", label: "Info", icon: Info, requiredRole: 'examenfunctionaris' },
    { href: "/status", label: "Status", icon: ServerCog },
    { href: "/test/beoordelingen", label: "Test Pagina", icon: Beaker },
    { href: "/instellingen", label: "Instellingen", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useUser();
  const { activeBeoordelaar } = useActiveUser();
  const isLoggedIn = !!user && !!activeBeoordelaar;
  
  // Hydration fix: delay rendering of role-specific items until client-side mount
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);


  const isActive = (href: string) => {
    // Special case for some paths to match their sub-paths
    if (["/beoordelen", "/feedback", "/studenten", "/status", "/instellingen", "/test"].includes(href)) {
      return pathname.startsWith(href);
    }
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/" className="flex flex-col items-center gap-2 p-4">
          <Image src="/images/logo-no-text.png" alt="SPLAT Logo" width={48} height={48} />
          <span className="font-semibold text-lg">SPLAT</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {isLoggedIn && menuItems.map((item) => (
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
        <SidebarMenu className="mt-auto">
            {secondaryMenuItems.map((item) => {
              // Hide settings if not logged in
              if (item.href === '/instellingen' && !isLoggedIn) return null;

              // Hide based on role, only after client has mounted to prevent hydration errors
              if (item.requiredRole && (!isClient || activeBeoordelaar?.rol !== item.requiredRole)) {
                return null;
              }
              
              return (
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
              )
            })}
        </SidebarMenu>
      </SidebarContent>
      {isLoggedIn && (
        <SidebarFooter>
          <Button asChild>
            <Link href="/beoordelen/eigen">
              <PlusCircle className="mr-2 h-4 w-4" />
              Nieuwe Beoordeling
            </Link>
          </Button>
        </SidebarFooter>
      )}
    </Sidebar>
  );
}
