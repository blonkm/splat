
'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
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
import type { Werkproces, Kerntaak, Beoordelaar } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { WerkprocesEditForm } from './werkproces-edit-form';

export default function WerkprocessenPage() {
  const { user } = useAuth();
  const [kerntaken, setKerntaken] = useState(mockKerntaken);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedWerkproces, setSelectedWerkproces] = useState<Werkproces | null>(null);

  const getWerkprocesDisplayName = (werkproces: Werkproces) => {
    return `${werkproces.id} ${werkproces.naam}`;
  };

  const handleEditClick = (werkproces: Werkproces) => {
    setSelectedWerkproces(werkproces);
    setIsEditDialogOpen(true);
  };
  
  const handleSaveChanges = (updatedWerkproces: Werkproces) => {
    setKerntaken(prevKerntaken => {
        return prevKerntaken.map(kt => ({
            ...kt,
            werkprocessen: kt.werkprocessen.map(wp => 
                wp.id === updatedWerkproces.id ? updatedWerkproces : wp
            )
        }));
    });
    // Update the mock data source directly
    const kerntaakIndex = mockKerntaken.findIndex(kt => kt.werkprocessen.some(wp => wp.id === updatedWerkproces.id));
    if (kerntaakIndex !== -1) {
        const werkprocesIndex = mockKerntaken[kerntaakIndex].werkprocessen.findIndex(wp => wp.id === updatedWerkproces.id);
        if (werkprocesIndex !== -1) {
            mockKerntaken[kerntaakIndex].werkprocessen[werkprocesIndex] = updatedWerkproces;
        }
    }
    
    setIsEditDialogOpen(false);
  }

  return (
    <>
    <div className="space-y-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Werkprocessen Beheer
        </h1>
        {user?.rol === 'examenfunctionaris' && (
            <div className="ml-auto">
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Nieuwe Kerntaak
                </Button>
            </div>
        )}
      </div>
      <div className="space-y-4">
        <Accordion
          type="multiple"
          defaultValue={kerntaken.map((kt) => kt.id)}
          className="w-full space-y-4"
        >
          {kerntaken.map((kerntaak) => (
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
                    {kerntaak.werkprocessen.map((werkproces) => {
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
                                {user?.rol === 'examenfunctionaris' ? (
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
                    {user?.rol === 'examenfunctionaris' && (
                      <Button variant="outline" className="w-full mt-4">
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
                    alleBeoordelaars={mockBeoordelaars.filter(b => b.rol === 'docent')}
                    onSave={handleSaveChanges}
                    onCancel={() => setIsEditDialogOpen(false)}
                />
            )}
        </DialogContent>
    </Dialog>
    </>
  );
}
