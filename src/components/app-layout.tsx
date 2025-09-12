
'use client';

import Link from 'next/link';
import { UserCircle, LogOut, MessageSquare } from 'lucide-react';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { AppSidebar } from '@/components/app-sidebar';
import { useAuth, AuthProvider } from '@/hooks/use-auth';
import { mockBeoordelaars, mockFeedbackItems } from '@/lib/data';
import { useState } from 'react';
import FeedbackForm from '@/app/feedback/feedback-form';
import { FeedbackItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';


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


function FloatingFeedbackButton() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleAddFeedback = (newFeedback: Omit<FeedbackItem, 'id' | 'createdAt' | 'comments' | 'authorId' | 'votes'>) => {
        if (!user) return;
        const newItem: FeedbackItem = {
            ...newFeedback,
            id: `FB-${Date.now()}`,
            authorId: user.id,
            createdAt: new Date().toISOString(),
            comments: [],
            votes: 1,
        };
        mockFeedbackItems.unshift(newItem);
        setIsFormOpen(false);
        toast({
            title: "Feedback Ontvangen",
            description: "Bedankt voor je verzoek! Het is toegevoegd aan de lijst.",
        });
    }
    
    if (!user) return null;

    return (
        <>
            <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Deel je Feedback</DialogTitle>
                    <DialogDescription>
                        Heb je een idee, een bug gevonden, of een feature-verzoek? Laat het ons weten!
                    </DialogDescription>
                </DialogHeader>
                <FeedbackForm onSubmit={handleAddFeedback} onCancel={() => setIsFormOpen(false)}/>
                </DialogContent>
            </Dialog>

            <Button
                onClick={() => setIsFormOpen(true)}
                className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
                size="icon"
            >
                <MessageSquare className="h-6 w-6" />
                <span className="sr-only">Geef Feedback</span>
            </Button>
        </>
    )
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
          <FloatingFeedbackButton />
        </SidebarInset>
      </SidebarProvider>
    </AuthProvider>
  );
}
