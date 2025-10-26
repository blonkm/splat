
'use client';

import { useState, useMemo } from 'react';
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
import type { Werkproces, Kerntaak, Criterium } from '@/lib/types';
import { useFirestore, useUser, useCollection, useMemoFirebase, errorEmitter, FirestorePermissionError } from '@/firebase';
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

function WerkprocessenLijst({ kerntaakId }: { kerntaakId: string }) {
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
        <ul className="space-y-4 pt-2">
            {werkprocessen.map((werkproces) => (
                <li
                    key={werkproces.id}
                    className="flex items-center justify-between rounded-md border bg-secondary/30 p-4"
                >
                    <div className="font-medium">{getWerkprocesDisplayName(werkproces)}</div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem disabled>
                                Beoordelaars Toewijzen
                            </DropdownMenuItem>
                            <DropdownMenuItem disabled>
                                Wijzigen
                            </DropdownMenuItem>
                            <DropdownMenuItem disabled className="text-destructive">
                                Verwijderen
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </li>
            ))}
        </ul>
    );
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
            const { criteria, ...werkprocesData } = werkproces;
            batch.set(werkprocesRef, werkprocesData);
            
            criteria.forEach(criterium => {
                const criteriumRef = doc(werkprocesRef, 'criteria', criterium.id);
                batch.set(criteriumRef, criterium);
            });
        });
    });

    batch.commit().then(() => {
        toast({
            title: 'Import Succesvol',
            description: `${mockKerntaken.length} kerntaken en hun werkprocessen zijn geïmporteerd.`,
        });
        setIsImporting(false);
    }).catch(error => {
        const contextualError = new FirestorePermissionError({
          operation: 'write',
          path: 'batch operation', // Batch operations don't have a single path
          requestResourceData: { note: 'Batch import of kerntaken' },
        });
        errorEmitter.emit('permission-error', contextualError);
        setIsImporting(false);
    });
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
            {isExamenfunctionaris && (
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
                  <WerkprocessenLijst kerntaakId={kerntaak.id} />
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
                    Wijs beoordelaars toe aan het werkproces: <strong>{selectedWerkproces && `${selectedWerkproces.id} ${selectedWerkproces.naam}`}</strong>
                </DialogDescription>
            </DialogHeader>
            {selectedWerkproces && (
                <WerkprocesEditForm
                    werkproces={selectedWerkproces}
                    alleBeoordelaars={mockBeoordelaars}
                    onSave={() => {}}
                    onCancel={() => setIsEditDialogOpen(false)}
                />
            )}
        </DialogContent>
    </Dialog>
    </>
  );
}
