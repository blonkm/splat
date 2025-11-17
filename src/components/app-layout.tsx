'use client';

import Link from 'next/link';
import { UserCircle, LogOut, MessageSquare, LogIn } from 'lucide-react';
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
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { AppSidebar } from '@/components/app-sidebar';
import { useUser, useAuth, useFirestore } from '@/firebase';
import { useState, useEffect } from 'react';
import FeedbackForm from '@/app/feedback/feedback-form';
import { FeedbackItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { signOut } from 'firebase/auth';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection } from 'firebase/firestore';
import { useActiveUser } from '@/context/active-user-context';
import { useRouter, usePathname } from 'next/navigation';
import MaintenancePage from '@/app/maintenance/page';


function UserMenu() {
  const { user, isUserLoading } = useUser();
  const { activeBeoordelaar, clearActiveBeoordelaar } = useActiveUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      if (auth.currentUser) {
        await signOut(auth);
      }
      clearActiveBeoordelaar();
      router.push('/login');
    } catch (error) {
      console.error("Sign-out failed", error);
    }
  };

  if (isUserLoading) {
    return <div className="h-8 w-24 rounded-full bg-gray-200 animate-pulse" />;
  }

  if (!user || !activeBeoordelaar) {
    return (
        <Button asChild>
          <Link href="/login">
            <LogIn className="mr-2 h-4 w-4" />
            Login
          </Link>
        </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex items-center gap-2 rounded-full px-3 py-1 h-auto"
        >
          <span className="text-sm font-medium">{activeBeoordelaar.naam}</span>
          <UserCircle className="h-6 w-6" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          <p>Ingelogd als</p>
          <p className="font-normal text-muted-foreground">{activeBeoordelaar.naam}</p>
           <p className="font-normal text-xs text-muted-foreground pt-1 capitalize">{activeBeoordelaar.rol}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/instellingen">Instellingen</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Wisselen van gebruiker
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


function FloatingFeedbackButton() {
    const { user } = useUser();
    const { activeBeoordelaar } = useActiveUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleAddFeedback = (newFeedback: Omit<FeedbackItem, 'id' | 'createdAt' | 'comments' | 'authorId' | 'votes'>) => {
        if (!user || !activeBeoordelaar || !firestore) return;
        const feedbackCollection = collection(firestore, 'feedback');
        const newItem: Omit<FeedbackItem, 'id'> = {
            ...newFeedback,
            authorId: activeBeoordelaar.id, // Use the active assessor's ID
            createdAt: new Date().toISOString(),
            comments: [],
            votes: 1,
        };
        addDocumentNonBlocking(feedbackCollection, newItem);
        setIsFormOpen(false);
        toast({
            title: "Feedback Ontvangen",
            description: "Bedankt voor je verzoek! Het is opgeslagen in de database.",
        });
    }
    
    if (!user || !activeBeoordelaar) return null;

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
  const { activeBeoordelaar } = useActiveUser();
  const pathname = usePathname();
  const router = useRouter();

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const inMaintenanceMode = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true';
  const canBypassMaintenance = activeBeoordelaar?.rol === 'examenfunctionaris';

  useEffect(() => {
    if (isClient && inMaintenanceMode && !canBypassMaintenance && pathname !== '/maintenance' && pathname !== '/login') {
      router.replace('/maintenance');
    }
    if (isClient && !inMaintenanceMode && pathname === '/maintenance') {
      router.replace('/');
    }
  }, [isClient, inMaintenanceMode, canBypassMaintenance, pathname, router]);

  // Render nothing on server or during redirect
  if (!isClient) {
    return null;
  }
  
  if (inMaintenanceMode && !canBypassMaintenance) {
    // Only render the maintenance page or login page
    if (pathname === '/maintenance' || pathname === '/login') {
      return <main className="flex flex-1 flex-col">{children}</main>;
    }
    // Render nothing else while redirecting
    return null;
  }

  // Prevent sidebar and header on login and maintenance pages in normal mode
  if (pathname === '/login' || pathname === '/maintenance') {
    return <main className="flex flex-1 flex-col">{children}</main>;
  }

  return (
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
  );
}
