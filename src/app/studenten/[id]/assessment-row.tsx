
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { View, Trash2, MessageSquare, Calendar } from 'lucide-react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useFirestore, deleteDocumentNonBlocking } from '@/firebase';
import type { Beoordeling, ExamenType } from '@/lib/types';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useActiveUser } from '@/context/active-user-context';
import { mockBeoordelaars } from '@/lib/data';

const getGradeColor = (grade: number) => {
  if (grade < 5.5) return 'destructive';
  if (grade < 7) return 'secondary';
  return 'default';
};

const getStatusVariant = (status: 'concept' | 'definitief' | 'ingevoerd') => {
  switch (status) {
    case 'concept':
      return 'secondary';
    case 'definitief':
      return 'default';
    case 'ingevoerd':
      return 'success';
    default:
      return 'outline';
  }
}

export function AssessmentRow({ studentId, werkprocesId, assessments, type }: { studentId: string, werkprocesId: string, assessments: Beoordeling[], type: ExamenType }) {
    const { activeBeoordelaar } = useActiveUser();
    const isExamenfunctionaris = activeBeoordelaar?.rol === 'examenfunctionaris';
    const firestore = useFirestore();
    const { toast } = useToast();

    const [beoordelingToDelete, setBeoordelingToDelete] = useState<Beoordeling | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const individueleBeoordelingen = assessments.filter(b => b.type === 'individueel' || !b.type);
    const gezamenlijkeBeoordeling = assessments.find(b => b.type === 'gezamenlijk');

    const displayBeoordeling = gezamenlijkeBeoordeling || [...individueleBeoordelingen].sort((a, b) => new Date(b.datum).getTime() - new Date(a.datum).getTime())[0];

    const canDoJointAssessment = individueleBeoordelingen.length >= 2;

    const getButtonLink = (beoordeling?: Beoordeling) => {
        let base = '/beoordelen/eigen';
        const params = new URLSearchParams({
            studentId: studentId,
            werkprocesId: werkprocesId,
            examenType: type,
        });

        if (canDoJointAssessment || gezamenlijkeBeoordeling) {
             base = '/beoordelen/gezamenlijk';
        }

        if (beoordeling && (beoordeling.type === 'individueel' || !beoordeling.type)) {
             params.set('beoordelingId', beoordeling.id);
             base = '/beoordelen/eigen';
        }
        
        return `${base}?${params.toString()}`;
    }

    const getButtonText = () => {
        if (gezamenlijkeBeoordeling) return 'Details Bekijken';
        if (canDoJointAssessment) return 'Gezamenlijk Afronden';
        
        const currentUserHasSubmitted = individueleBeoordelingen.some(b => b.beoordelaarIds.includes(activeBeoordelaar?.id || ''));
        if (currentUserHasSubmitted) return 'Mijn Beoordeling Wijzigen';
        
        return 'Start Beoordeling';
    }

    const mainActionLink = getButtonLink();
    const mainActionText = getButtonText();
    
    const showStartButton = !canDoJointAssessment && !gezamenlijkeBeoordeling;

    const deleteBeoordeling = (beoordeling: Beoordeling) => {
        if (!firestore || !isExamenfunctionaris) return;
        setBeoordelingToDelete(beoordeling);
    }

    const handleConfirmDelete = async () => {
        if (!beoordelingToDelete || !firestore) return;
        setIsDeleting(true);
        try {
            const docRef = doc(firestore, 'studenten', beoordelingToDelete.studentId, 'beoordelingen', beoordelingToDelete.id);
            deleteDocumentNonBlocking(docRef);
            toast({
                title: "Beoordeling Verwijderd",
                description: "De individuele beoordeling is succesvol verwijderd.",
            });
        } catch (e) {
            console.error(e);
            toast({
                variant: "destructive",
                title: "Fout",
                description: "Kon de beoordeling niet verwijderen.",
            });
        } finally {
            setIsDeleting(false);
            setBeoordelingToDelete(null);
        }
    }

    return (
        <>
            <AlertDialog open={!!beoordelingToDelete} onOpenChange={(open) => !open && setBeoordelingToDelete(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Weet u het zeker?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Deze actie kan niet ongedaan worden gemaakt. Dit zal de geselecteerde individuele beoordeling permanent verwijderen.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setBeoordelingToDelete(null)} disabled={isDeleting}>Annuleren</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmDelete} disabled={isDeleting} className="bg-destructive hover:bg-destructive/90">
                            {isDeleting ? 'Verwijderen...' : 'Ja, verwijder beoordeling'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 rounded-md bg-secondary/50">
                <div className='flex-1'>
                    <p className="font-medium capitalize">{type}</p>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                        {isExamenfunctionaris && individueleBeoordelingen.length > 0 ? (
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="link" className="p-0 h-auto text-xs text-muted-foreground">
                                        {gezamenlijkeBeoordeling ? 'Definitief beoordeeld' : `${individueleBeoordelingen.length} / 2 individuele beoordelingen`}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-96">
                                    <div className="space-y-4">
                                        <div className="space-y-1">
                                            <h4 className="font-medium leading-none">Individuele Beoordelingen</h4>
                                            <p className="text-sm text-muted-foreground">Overzicht van alle ingediende individuele beoordelingen.</p>
                                        </div>
                                        <ul className="space-y-2">
                                            {individueleBeoordelingen.map(b => {
                                                const beoordelaar = mockBeoordelaars.find(be => be.id === b.beoordelaarIds[0]);
                                                return (
                                                    <li key={b.id} className="flex items-center justify-between p-2 rounded-md border">
                                                        <div>
                                                            <p className="text-sm font-medium">{beoordelaar?.naam || 'Onbekende beoordelaar'}</p>
                                                            <p className="text-xs text-muted-foreground">{format(new Date(b.datum), 'dd-MM-yyyy HH:mm')}</p>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <Button variant="outline" size="icon" className="h-8 w-8" asChild>
                                                                <Link href={getButtonLink(b)}><View className="h-4 w-4" /></Link>
                                                            </Button>
                                                            <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => deleteBeoordeling(b)}>
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        ) : (
                            <span>{gezamenlijkeBeoordeling ? 'Definitief beoordeeld' : `${individueleBeoordelingen.length} / 2 individuele beoordelingen`}</span>
                        )}

                        {displayBeoordeling?.afnameDatum && (
                            <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {format(new Date(displayBeoordeling.afnameDatum), 'dd-MM-yyyy')}
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-4 mt-2 sm:mt-0">
                    {displayBeoordeling ? (
                        <>
                            {displayBeoordeling.opmerking && (
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <MessageSquare className="h-4 w-4" />
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-80">
                                        <div className="grid gap-4">
                                            <div className="space-y-2">
                                                <h4 className="font-medium leading-none">Algemene Opmerking</h4>
                                            </div>
                                            <p className="text-sm">{displayBeoordeling.opmerking}</p>
                                        </div>
                                    </PopoverContent>
                                </Popover>
                            )}
                            <Badge variant={getStatusVariant(displayBeoordeling.status || 'concept')} className="w-20 justify-center">
                                {displayBeoordeling.status || 'concept'}
                            </Badge>
                            <Badge variant={getGradeColor(displayBeoordeling.eindcijfer)} className="w-16 justify-center py-1 text-sm">
                                {displayBeoordeling.eindcijfer.toFixed(1)}
                            </Badge>
                        </>
                    ) : (
                        <Badge variant="outline" className="w-16 justify-center py-1 text-sm">N.v.t.</Badge>
                    )}

                    <Button asChild variant="outline" size="sm" disabled={!isExamenfunctionaris && !showStartButton && !gezamenlijkeBeoordeling}>
                        <Link href={mainActionLink}>{mainActionText}</Link>
                    </Button>
                </div>
            </div>
        </>
    )
}
