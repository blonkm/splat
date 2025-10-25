
'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Upload, FileWarning } from 'lucide-react';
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
import { mockKerntaken, mockBeoordelaars } from '@/lib/data';
import type { Werkproces, Kerntaak } from '@/lib/types';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { WerkprocesEditForm } from './werkproces-edit-form';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import { collection, doc, writeBatch } from 'firebase/firestore';


function WerkprocessenSkeleton() {
    return (
        <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
                 <Skeleton key={i} className="h-20 w-full rounded-lg" />
            ))}
        </div>
    )
}

export default function WerkprocessenPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [isImporting, setIsImporting] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedWerkproces, setSelectedWerkproces] = useState<Werkproces | null>(null);

  const kerntakenQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'kerntaken');
  }, [firestore]);
  
  const { data: kerntaken, isLoading: isKerntakenLoading } = useCollection<Omit<Kerntaak, 'werkprocessen'>>(kerntakenQuery);


  const getWerkprocesDisplayName = (werkproces: Werkproces) => {
    return `${werkproces.id} ${werkproces.naam}`;
  };

  const handleEditClick = (werkproces: Werkproces) => {
    setSelectedWerkproces(werkproces);
    setIsEditDialogOpen(true);
  };
  
  const handleSaveChanges = (updatedWerkproces: Werkproces) => {
    // This will now require updating the mock data locally.
    // This is a temporary solution for the prototype.
    const kerntaakIndex = mockKerntaken.findIndex(kt => kt.werkprocessen.some(wp => wp.id === updatedWerkproces.id));
    if (kerntaakIndex > -1) {
        const werkprocesIndex = mockKerntaken[kerntaakIndex].werkprocessen.findIndex(wp => wp.id === updatedWerkproces.id);
        if (werkprocesIndex > -1) {
            mockKerntaken[kerntaakIndex].werkprocessen[werkprocesIndex] = updatedWerkproces;
        }
    }
    
    setIsEditDialogOpen(false);
    toast({
        title: "Wijziging Opgeslagen (Prototype)",
        description: "De wijziging is lokaal opgeslagen en is zichtbaar na een refresh."
    })
  }

  const handleImport = async () => {
    if (!firestore || isImporting) return;
    setIsImporting(true);

    const batch = writeBatch(firestore);

    mockKerntaken.forEach(kerntaak => {
        const { werkprocessen, ...kerntaakData } = kerntaak;
        const kerntaakRef = doc(firestore, 'kerntaken', kerntaak.id);
        batch.set(kerntaakRef, kerntaakData);

        werkprocessen.forEach(werkproces => {
            const werkprocesRef = doc(kerntaakRef, 'werkprocessen', werkproces.id);
            batch.set(werkprocesRef, werkproces);
        });
    });

    try {
        await batch.commit();
        toast({
            title: 'Import Succesvol',
            description: `${mockKerntaken.length} kerntaken en hun werkprocessen zijn geïmporteerd.`,
        });
    } catch (error: any) {
        console.error("Fout bij importeren:", error);
        toast({
            variant: "destructive",
            title: "Import Mislukt",
            description: error.message || "De kerntaken konden niet worden geïmporteerd. Controleer de console voor meer details."
        })
    } finally {
        setIsImporting(false);
    }
  }
  
  const isExamenfunctionaris = user && !user.isAnonymous;


  return (
    <>
    <div className="space-y-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Werkprocessen Beheer
        </h1>
        <div className="ml-auto flex items-center gap-2">
            {isExamenfunctionaris && !isKerntakenLoading && (!kerntaken || kerntaken.length === 0) && (
                <Button size="sm" className="h-8 gap-1" onClick={handleImport} disabled={isImporting}>
                <Upload className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    {isImporting ? 'Importeren...' : 'Importeer Kerntaken'}
                </span>
                </Button>
            )}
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
                    {isExamenfunctionaris && <p>Klik op "Importeer Kerntaken" om de standaard data te laden.</p>}
                </div>
            </CardContent>
          </Card>
      ) : (
      <div className="space-y-4">
        <Accordion
          type="multiple"
          defaultValue={kerntaken.map((kt) => kt.id)}
          className="w-full space-y-4"
        >
          {mockKerntaken.map((kerntaak) => ( // Tijdelijk mockdata gebruiken voor weergave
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
                  <div className="space-y-4">
                    {kerntaak.werkprocessen && kerntaak.werkprocessen.map((werkproces) => {
                        const toegewezenBeoordelaars = mockBeoordelaars.filter(b => werkproces.beoordelaars?.includes(b.id));

                        return (
                           <div
                            key={werkproces.id}
                            className="flex items-center justify-between rounded-md border p-4"
                            >
                                <div>
                                <p className="font-medium">
                                    {getWerkprocesDisplayName(werkproces)}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {toegewezenBeoordelaars.length > 0 ? `Toegewezen aan: ${toegewezenBeoordelaars.map(b => b.naam).join(', ')}` : 'Nog geen beoordelaars toegewezen'}
                                </p>
                                </div>
                                {isExamenfunctionaris ? (
                                    <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                        <span className="sr-only">Open menu</span>
                                        <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={() => handleEditClick(werkproces)}>Toewijzen</DropdownMenuItem>
                                        <DropdownMenuItem disabled>Criteria beheren</DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive" disabled>
                                        Verwijder
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                    </DropdownMenu>
                                ) : null}
                            </div>
                        )
                    })}
                    {isExamenfunctionaris && (
                      <Button variant="outline" className="w-full mt-4" disabled>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Nieuw Werkproces Toevoegen
                      </Button>
                    )}
                  </div>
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
                <DialogTitle>Beoordelaars Toewijzen</DialogTitle>
                <DialogDescription>
                    Wijs beoordelaars toe aan het werkproces: <strong>{selectedWerkproces && getWerkprocesDisplayName(selectedWerkproces)}</strong>
                </DialogDescription>
            </DialogHeader>
            {selectedWerkproces && (
                <WerkprocesEditForm
                    werkproces={selectedWerkproces}
                    alleBeoordelaars={mockBeoordelaars}
                    onSave={handleSaveChanges}
                    onCancel={() => setIsEditDialogOpen(false)}
                />
            )}
        </DialogContent>
    </Dialog>
    </>
  );
}

    