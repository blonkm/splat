'use client';

import { useState, useMemo } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Upload, FileWarning, Users, Edit } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import type { Werkproces, Kerntaak, Beoordelaar } from '@/lib/types';
import { useFirestore, useUser, useCollection, useMemoFirebase, errorEmitter, FirestorePermissionError } from '@/firebase';
import { WerkprocesEditForm } from './werkproces-edit-form';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import { collection, doc, getDocs } from 'firebase/firestore';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useActiveUser } from '@/context/active-user-context';
import Link from 'next/link';


function WerkprocessenSkeleton() {
    return (
        <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
                 <Skeleton key={i} className="h-20 w-full rounded-lg" />
            ))}
        </div>
    )
}

function WerkprocessenLijst({ kerntaakId, onEdit }: { kerntaakId: string, onEdit: (werkproces: Werkproces & {kerntaakId: string}) => void }) {
    const firestore = useFirestore();

    const werkprocessenQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return collection(firestore, `kerntaken/${kerntaakId}/werkprocessen`);
    }, [firestore, kerntaakId]);

    const { data: werkprocessen, isLoading } = useCollection<Werkproces>(werkprocessenQuery);

    if (isLoading) {
        return <p className="text-sm text-muted-foreground p-4">Werkprocessen laden...</p>;
    }

    if (!werkprocessen || werkprocessen.length === 0) {
        return <p className="text-sm text-muted-foreground p-4">Geen werkprocessen gevonden voor deze kerntaak.</p>;
    }
    
    const getWerkprocesDisplayName = (werkproces: Werkproces) => {
      return `${werkproces.id} ${werkproces.naam}`;
    };

    return (
      <TooltipProvider>
        <ul className="space-y-4 pt-2">
            {werkprocessen.map((werkproces) => {
                const toegewezenBeoordelaarIds = werkproces.beoordelaars || [];

                return (
                 <li
                    key={werkproces.id}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-md border bg-secondary/30 p-4 gap-4"
                >
                    <div className="font-medium">{getWerkprocesDisplayName(werkproces)}</div>
                     <div className="flex items-center gap-4">
                         <div className="flex items-center -space-x-2">
                            {toegewezenBeoordelaarIds.map(id => (
                                <Tooltip key={id}>
                                    <TooltipTrigger asChild>
                                        <Avatar className="h-7 w-7 border-2 border-background">
                                            <AvatarFallback className="text-xs">{id.substring(0, 2).toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        {id}
                                    </TooltipContent>
                                </Tooltip>
                            ))}
                             {toegewezenBeoordelaarIds.length === 0 && (
                                <Badge variant="outline">Geen beoordelaars</Badge>
                             )}
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => onEdit({ ...werkproces, kerntaakId })}>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Beoordelaars wijzigen
                                </DropdownMenuItem>
                                <DropdownMenuItem disabled className="text-destructive">
                                    Verwijderen
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                     </div>
                </li>
                )
            })}
        </ul>
      </TooltipProvider>
    );
}


export default function WerkprocessenPage() {
  const { user } = useUser();
  const { activeBeoordelaar } = useActiveUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedWerkproces, setSelectedWerkproces] = useState<(Werkproces & { kerntaakId: string }) | null>(null);

  const kerntakenQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'kerntaken');
  }, [firestore]);
  
  const { data: kerntaken, isLoading: isKerntakenLoading } = useCollection<Omit<Kerntaak, 'werkprocessen'>>(kerntakenQuery);

  const handleEditWerkproces = (werkproces: Werkproces & { kerntaakId: string }) => {
    if (activeBeoordelaar?.rol !== 'examenfunctionaris') {
        toast({
            variant: 'destructive',
            title: 'Geen permissie',
            description: 'Alleen een examenfunctionaris mag beoordelaars wijzigen.'
        });
        return;
    }
    setSelectedWerkproces(werkproces);
    setIsEditDialogOpen(true);
  }

  const handleSaveChanges = async (updatedWerkproces: Werkproces & { kerntaakId: string }) => {
    if (!firestore || !selectedWerkproces?.id) return;
    
    const werkprocesRef = doc(firestore, 'kerntaken', updatedWerkproces.kerntaakId, 'werkprocessen', selectedWerkproces.id);
    
    // We need to fetch all beoordelaars from the database to validate against.
    // For now, we will assume the IDs are correct as we don't have a 'beoordelaars' collection.
    const alleBeoordelaarIds = []; // This would be fetched in a real app.
    
    updateDocumentNonBlocking(werkprocesRef, { beoordelaars: updatedWerkproces.beoordelaars });

    toast({
      title: "Beoordelaars Bijgewerkt",
      description: `De beoordelaars voor ${selectedWerkproces.naam} zijn opgeslagen.`
    });
    setIsEditDialogOpen(false);
    setSelectedWerkproces(null);
  };
  
  if (!user || !activeBeoordelaar) {
     return (
       <Card>
        <CardContent className="flex items-center justify-center h-96 text-center text-muted-foreground p-6">
            <div>
                <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-4">Selecteer een gebruiker om de werkprocessen te bekijken.</p>
                 <Button asChild variant="link">
                    <Link href="/login">Ga naar de login pagina</Link>
                </Button>
            </div>
        </CardContent>
      </Card>
    )
  }
  
  const isExamenfunctionaris = activeBeoordelaar.rol === 'examenfunctionaris';


  return (
    <>
    <div className="space-y-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Werkprocessen Beheer
        </h1>
        <div className="ml-auto flex items-center gap-2">
            {isExamenfunctionaris && (
                <Button disabled>
                    <PlusCircle className="mr-2 h-4 w-4" /> Nieuwe Kerntaak
                </Button>
            )}
        </div>
      </div>

      {isKerntakenLoading ? (
         <WerkprocessenSkeleton />
      ) : !kerntaken || kerntaken.length === 0 ? (
           <Card>
            <CardContent className="flex items-center justify-center h-64 text-center text-muted-foreground p-6">
                <div>
                    <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-4">Geen kerntaken gevonden in de database.</p>
                </div>
            </CardContent>
          </Card>
      ) : (
      <div className="space-y-4">
        <Accordion
          type="multiple"
          defaultValue={(kerntaken || []).map((kt) => kt.id)}
          className="w-full space-y-4"
        >
          {kerntaken?.map((kerntaak) => ( 
            <AccordionItem
              value={kerntaak.id}
              key={kerntaak.id}
              className="border-b-0"
            >
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                <AccordionTrigger className="px-6 py-4 text-base font-semibold font-headline hover:no-underline">
                  {kerntaak.naam}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <WerkprocessenLijst kerntaakId={kerntaak.id} onEdit={handleEditWerkproces} />
                </AccordionContent>
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      )}
    </div>
    
    <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Beoordelaars Wijzigen</DialogTitle>
                <DialogDescription>
                    Wijs precies twee beoordelaars toe aan het werkproces: <strong>{selectedWerkproces && `${selectedWerkproces.id} ${selectedWerkproces.naam}`}</strong>
                </DialogDescription>
            </DialogHeader>
            {selectedWerkproces && (
                <WerkprocesEditForm
                    werkproces={selectedWerkproces}
                    alleBeoordelaars={[]} // Pass empty array as we don't have a live collection for this
                    onSave={handleSaveChanges}
                    onCancel={() => setIsEditDialogOpen(false)}
                />
            )}
        </DialogContent>
    </Dialog>
    </>
  );
}
