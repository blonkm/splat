
'use client';

import Link from 'next/link';
import { UserCircle, LogOut } from 'lucide-react';
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuSubContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from '@/components/ui/dropdown-menu';
import { AppSidebar } from '@/components/app-sidebar';
import { useAuth, AuthProvider } from '@/hooks/use-auth';
import { mockBeoordelaars } from '@/lib/data';

function UserMenu() {
  const { user, setUser } = useAuth();

  if (!user) {
    return (
       <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="overflow-hidden rounded-full"
          >
            <UserCircle className="h-6 w-6" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
           <DropdownMenuLabel>Selecteer Gebruiker</DropdownMenuLabel>
           <DropdownMenuRadioGroup value={user?.id} onValueChange={(id) => setUser(mockBeoordelaars.find(b => b.id === id) || null)}>
            {mockBeoordelaars.map((beoordelaar) => (
              <DropdownMenuRadioItem key={beoordelaar.id} value={beoordelaar.id}>
                {beoordelaar.naam}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex items-center gap-2 rounded-full px-3 py-1 h-auto"
        >
          <span className="text-sm font-medium">{user.naam}</span>
          <UserCircle className="h-6 w-6" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          <p>Ingelogd als</p>
          <p className="font-normal text-muted-foreground">{user.naam}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
         <DropdownMenuSub>
          <DropdownMenuSubTrigger>Wissel Gebruiker</DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>
               <DropdownMenuRadioGroup value={user.id} onValueChange={(id) => setUser(mockBeoordelaars.find(b => b.id === id) || null)}>
                {mockBeoordelaars.map((beoordelaar) => (
                  <DropdownMenuRadioItem key={beoordelaar.id} value={beoordelaar.id}>
                    {beoordelaar.naam}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/instellingen">Instellingen</Link>
        </DropdownMenuItem>
        <DropdownMenuItem>Support</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setUser(null)}>
          <LogOut className="mr-2 h-4 w-4" />
          Uitloggen
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


export function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 sm:pt-4">
            <SidebarTrigger className="sm:hidden" />
            <div className="ml-auto flex items-center gap-4">
              <UserMenu />
            </div>
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </AuthProvider>
  );
}
