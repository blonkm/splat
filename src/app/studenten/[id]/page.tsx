'use client';

import { use, useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { User, Mail, PlusCircle, FileWarning, Download, MessageSquare, Calendar, Pencil, RefreshCw, Trash2, View } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useUser, useDoc, useFirestore, useMemoFirebase, useCollection, deleteDocumentNonBlocking } from '@/firebase';
import type { Beoordeling, ExamenType, Werkproces, Kerntaak, Student, Criterium } from '@/lib/types';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { doc, collection, getDocs, onSnapshot, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useActiveUser } from '@/context/active-user-context';
import { mockBeoordelaars } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

type StudentProfilePageProps = {
  params: Promise<{ id: string }>;
};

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

function AssessmentRow({ studentId, werkprocesId, assessments, type }: { studentId: string, werkprocesId: string, assessments: Beoordeling[], type: ExamenType }) {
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

        // Default action is joint assessment if possible/exists
        if (gezamenlijkeBeoordeling || canDoJointAssessment) {
             base = '/beoordelen/gezamenlijk';
        }
        
        // Specific override for EF to edit an individual assessment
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
    
    // Show dropdown for EF to edit specific items, or if there's more than one individual one to choose from.
    const showDropdown = isExamenfunctionaris && (gezamenlijkeBeoordeling || individueleBeoordelingen.length > 0);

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
        } catch(e) {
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
                 
                 {showDropdown ? (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                                {mainActionText}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem asChild>
                                <Link href={mainActionLink}>
                                    {gezamenlijkeBeoordeling ? 'Bekijk Gezamenlijke' : 'Start Gezamenlijke'}
                                </Link>
                            </DropdownMenuItem>
                            {individueleBeoordelingen.map(b => {
                                const beoordelaar = mockBeoordelaars.find(be => be.id === b.beoordelaarIds[0]);
                                return (
                                    <DropdownMenuItem key={b.id} asChild>
                                        <Link href={getButtonLink(b)}>
                                            Bewerk indiv. ({beoordelaar?.afkorting || 'onbekend'})
                                        </Link>
                                    </DropdownMenuItem>
                                )
                            })}
                        </DropdownMenuContent>
                    </DropdownMenu>
                 ) : (
                    <Button asChild variant="outline" size="sm" disabled={!isExamenfunctionaris && individueleBeoordelingen.length >= 2 && !gezamenlijkeBeoordeling}>
                        <Link href={mainActionLink}>{mainActionText}</Link>
                    </Button>
                 )}
            </div>
        </div>
        </>
    )
}

function StudentProfileSkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <Skeleton className="h-8 w-48 mb-2" />
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-5 w-48" />
                    </div>
                </div>
                <div className="flex gap-2">
                    <Skeleton className="h-9 w-28" />
                    <Skeleton className="h-9 w-40" />
                </div>
            </div>
            <Card>
                <CardHeader>
                    <Skeleton className="h-7 w-64" />
                    <Skeleton className="h-5 w-96" />
                </CardHeader>
                <CardContent className="space-y-4">
                     <Skeleton className="h-12 w-full" />
                     <Skeleton className="h-12 w-full" />
                     <Skeleton className="h-12 w-full" />
                </CardContent>
            </Card>
        </div>
    );
}

type WerkprocesWithDetails = Werkproces & { kerntaakId: string; kerntaakNaam: string };
type CriteriumWithWerkproces = Criterium & { werkprocesId: string };

export default function StudentProfilePage({ params }: StudentProfilePageProps) {
  const { id: studentId } = use(params);
  
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [recalculationTrigger, setRecalculationTrigger] = useState(0);
  
  const studentDocRef = useMemoFirebase(() => {
    if (!firestore || !studentId || isUserLoading || !user) return null;
    return doc(firestore, `studenten/${studentId}`);
  }, [firestore, studentId, isUserLoading, user]);

  const { data: student, isLoading: isStudentLoading } = useDoc<Student>(studentDocRef);
  
  const [studentBeoordelingen, setStudentBeoordelingen] = useState<Beoordeling[] | null>(null);
  const [areBeoordelingenLoading, setAreBeoordelingenLoading] = useState(true);

  useEffect(() => {
      if (!firestore || !studentId) {
          setAreBeoordelingenLoading(false);
          return;
      }
      setAreBeoordelingenLoading(true);
      const beoordelingenRef = collection(firestore, `studenten/${studentId}/beoordelingen`);
      const unsubscribe = onSnapshot(beoordelingenRef, (snapshot) => {
          const beoordelingen = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Beoordeling));
          setStudentBeoordelingen(beoordelingen);
          setAreBeoordelingenLoading(false);
      }, (error) => {
          console.error("Error fetching student assessments:", error);
          setAreBeoordelingenLoading(false);
      });

      return () => unsubscribe();
  }, [firestore, studentId, recalculationTrigger]);


  const { data: kerntaken, isLoading: areKerntakenLoading } = useCollection<Omit<Kerntaak, 'werkprocessen'>>(useMemoFirebase(() => firestore ? collection(firestore, 'kerntaken') : null, [firestore]));

  const [allWerkprocessen, setAllWerkprocessen] = useState<WerkprocesWithDetails[]>([]);
  const [allCriteria, setAllCriteria] = useState<CriteriumWithWerkproces[]>([]);
  const [isLoadingSubcollections, setIsLoadingSubcollections] = useState(true);

  useEffect(() => {
    if (!firestore || areKerntakenLoading || !kerntaken) {
        setIsLoadingSubcollections(areKerntakenLoading);
        return;
    }
    
    setIsLoadingSubcollections(true);
    const fetchSubcollections = async () => {
      try {
        if (kerntaken.length > 0) {
            const werkprocessenPromises = kerntaken.map(async (kt) => {
                const werkprocessenSnapshot = await getDocs(collection(firestore, `kerntaken/${kt.id}/werkprocessen`));
                return werkprocessenSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), kerntaakId: kt.id, kerntaakNaam: kt.naam } as WerkprocesWithDetails));
            });
            const werkprocessenArrays = await Promise.all(werkprocessenPromises);
            const fetchedWPs = werkprocessenArrays.flat();
            setAllWerkprocessen(fetchedWPs);

            if (fetchedWPs.length > 0) {
                const criteriaPromises = fetchedWPs.map(async (wp) => {
                    const criteriaSnapshot = await getDocs(collection(firestore, `kerntaken/${wp.kerntaakId}/werkprocessen/${wp.id}/criteria`));
                    return criteriaSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), werkprocesId: wp.id } as CriteriumWithWerkproces));
                });
                const criteriaArrays = await Promise.all(criteriaPromises);
                setAllCriteria(criteriaArrays.flat());
            }
        } else {
            setAllWerkprocessen([]);
            setAllCriteria([]);
        }
      } catch (error) {
        console.error("Error fetching subcollections:", error);
      } finally {
        setIsLoadingSubcollections(false);
      }
    }

    fetchSubcollections();
  }, [firestore, kerntaken, areKerntakenLoading]);

  
  const escapeCSV = (str: string | number | undefined | null) => {
      if (str === null || str === undefined) return '""';
      const stringVal = String(str);
      if (stringVal.includes('"') || stringVal.includes(',')) {
          return `"${stringVal.replace(/"/g, '""')}"`;
      }
      return `"${stringVal}"`;
  };

  const downloadCSV = (csvString: string, filename: string) => {
    const blob = new Blob([`\uFEFF${csvString}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const handleExportAllCriteria = () => {
    if (!student || !studentBeoordelingen) return;

    const headers = [
      'Student ID', 'Student Voornaam', 'Student Achternaam', 'Student Email', 'Student Klas',
      'Kerntaak ID', 'Kerntaak Naam', 'Werkproces ID', 'Werkproces Naam', 'Examen Type',
      'Beoordeling ID', 'Beoordeling Type', 'Beoordeling Status', 'Beoordeling Datum', 'Afname Datum', 'Beoordelaars IDs', 'Eindcijfer',
      'Criterium ID', 'Criterium Omschrijving', 'Score', 'Criterium Opmerking', 'Algemene Opmerking'
    ];
    
    const csvRows = [headers.join(',')];

    studentBeoordelingen.forEach(beoordeling => {
      const werkproces = allWerkprocessen.find(wp => wp.id === beoordeling.werkprocesId);
      if (!werkproces) return;

      const beoordelaarsIds = beoordeling.beoordelaarIds.join('; ');

      if (Object.keys(beoordeling.scores).length === 0) {
        const row = [
              escapeCSV(student.id), escapeCSV(student.voornaam), escapeCSV(student.achternaam), escapeCSV(student.email), escapeCSV(student.klas),
              escapeCSV(werkproces.kerntaakId), escapeCSV(werkproces.kerntaakNaam), escapeCSV(werkproces.id), escapeCSV(werkproces.naam), escapeCSV(beoordeling.examenType),
              escapeCSV(beoordeling.id), escapeCSV(beoordeling.type), escapeCSV(beoordeling.status), escapeCSV(new Date(beoordeling.datum).toLocaleString('nl-NL')),
              escapeCSV(beoordeling.afnameDatum ? new Date(beoordeling.afnameDatum).toLocaleDateString('nl-NL') : ''), escapeCSV(beoordelaarsIds),
              escapeCSV(beoordeling.eindcijfer.toFixed(1)), '', '', '', '', escapeCSV(beoordeling.opmerking)
          ];
          csvRows.push(row.join(','));
      } else {
        Object.entries(beoordeling.scores).forEach(([criteriumId, scoreData]) => {
            const criteriumInfo = allCriteria.find(c => c.id === criteriumId && c.werkprocesId === werkproces.id);
            const row = [
                escapeCSV(student.id), escapeCSV(student.voornaam), escapeCSV(student.achternaam), escapeCSV(student.email), escapeCSV(student.klas),
                escapeCSV(werkproces.kerntaakId), escapeCSV(werkproces.kerntaakNaam), escapeCSV(werkproces.id), escapeCSV(werkproces.naam), escapeCSV(beoordeling.examenType),
                escapeCSV(beoordeling.id), escapeCSV(beoordeling.type), escapeCSV(beoordeling.status), escapeCSV(new Date(beoordeling.datum).toLocaleString('nl-NL')),
                escapeCSV(beoordeling.afnameDatum ? new Date(beoordeling.afnameDatum).toLocaleDateString('nl-NL') : ''), escapeCSV(beoordelaarsIds),
                escapeCSV(beoordeling.eindcijfer.toFixed(1)), escapeCSV(criteriumId), escapeCSV(criteriumInfo?.omschrijving),
                escapeCSV(scoreData.score), escapeCSV(scoreData.opmerking), escapeCSV(beoordeling.opmerking)
            ];
            csvRows.push(row.join(','));
        });
      }
    });

    const csvString = csvRows.join('\r\n');
    downloadCSV(csvString, `resultaten_alle_criteria_${student.id}.csv`);
  };

  const handleExportFinalGrades = () => {
     if (!student || !studentBeoordelingen) return;

      const headers = [
        'Student ID', 'Student Voornaam', 'Student Achternaam',
        'Kerntaak ID', 'Kerntaak Naam', 'Werkproces ID', 'Werkproces Naam', 'Examen Type',
        'Status', 'Eindcijfer', 'Afname Datum', 'Beoordelaars IDs'
      ];
      const csvRows = [headers.join(',')];

      const finalAssessments = new Map<string, Beoordeling>();
      studentBeoordelingen.forEach(b => {
          const key = `${b.werkprocesId}-${b.examenType}`;
          const existing = finalAssessments.get(key);
          if (b.type === 'gezamenlijk' || !existing || (existing.type !== 'gezamenlijk' && new Date(b.datum) > new Date(existing.datum))) {
              finalAssessments.set(key, b);
          }
      });
      
      finalAssessments.forEach(beoordeling => {
          const werkproces = allWerkprocessen.find(wp => wp.id === beoordeling.werkprocesId);
          if (!werkproces) return;

          const beoordelaarsIds = beoordeling.beoordelaarIds.join('; ');
          
          const row = [
            escapeCSV(student.id), escapeCSV(student.voornaam), escapeCSV(student.achternaam),
            escapeCSV(werkproces.kerntaakId), escapeCSV(werkproces.kerntaakNaam), escapeCSV(werkproces.id), escapeCSV(werkproces.naam), escapeCSV(beoordeling.examenType),
            escapeCSV(beoordeling.status), escapeCSV(beoordeling.eindcijfer.toFixed(1)),
            escapeCSV(beoordeling.afnameDatum ? new Date(beoordeling.afnameDatum).toLocaleDateString('nl-NL') : ''),
            escapeCSV(beoordelaarsIds)
          ];
          csvRows.push(row.join(','));
      });
      
      const csvString = csvRows.join('\r\n');
      downloadCSV(csvString, `resultaten_eindcijfers_${student.id}.csv`);
  };
  
  if (!user && !isUserLoading) {
    return (
       <Card>
        <CardContent className="flex items-center justify-center h-96 text-center text-muted-foreground p-6">
            <div>
                <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-4">Log in om de studentgegevens te bekijken.</p>
            </div>
        </CardContent>
      </Card>
    )
  }

  const isLoading = isUserLoading || isStudentLoading || areBeoordelingenLoading || areKerntakenLoading || isLoadingSubcollections;

  if (isLoading) {
    return <StudentProfileSkeleton />;
  }
  
  if (!student) {
    if (!isStudentLoading) {
        notFound();
    }
    return <StudentProfileSkeleton />;
  }

  const getWerkprocesDisplayName = (wp: WerkprocesWithDetails) => {
    return `${wp.id} ${wp.naam} (${wp.kerntaakNaam})`;
  }


  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline">{student.voornaam} {student.achternaam}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>Student ID: {student.id}</span>
            </div>
            <div className="flex items-center gap-1">
              <Mail className="h-4 w-4" />
              <span>{student.email}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => setRecalculationTrigger(c => c + 1)}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Herbereken
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleExportFinalGrades}>
                  Exporteer Alleen Eindcijfers (samenvatting)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleExportAllCriteria}>
                  Exporteer Alle Criteria (uitgebreid)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button asChild>
            <Link href={`/beoordelen/eigen?studentId=${student.id}`}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Nieuwe Beoordeling
            </Link>
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Voortgangsoverzicht</CardTitle>
          <CardDescription>
            Overzicht van alle behaalde resultaten per kerntaak en werkproces.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {areKerntakenLoading || !kerntaken ? (
            <div className="flex items-center justify-center h-48 text-center text-muted-foreground">
                <p>Kerntaken worden geladen...</p>
            </div>
          ) : allWerkprocessen.length === 0 && !isLoadingSubcollections ? (
            <div className="flex items-center justify-center h-48 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                <p>Er zijn nog geen werkprocessen geconfigureerd. Voeg deze eerst toe.</p>
            </div>
          ) : (
          <Accordion type="multiple" defaultValue={kerntaken.map(kt => kt.id)} className="w-full">
            {kerntaken.map((kerntaak) => (
              <AccordionItem value={kerntaak.id} key={kerntaak.id}>
                <AccordionTrigger className="font-semibold text-base font-headline hover:no-underline">
                  {kerntaak.naam}
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-4 pt-2">
                    {allWerkprocessen.filter(wp => wp.kerntaakId === kerntaak.id).map((werkproces) => {
                      const assessmentsForWp = (studentBeoordelingen || []).filter(b => b.werkprocesId === werkproces.id);
                      const proefexamen = assessmentsForWp.filter(b => b.examenType === 'proefexamen');
                      const examen = assessmentsForWp.filter(b => b.examenType === 'examen');
                      const herkansing = assessmentsForWp.filter(b => b.examenType === 'herkansing');

                      return (
                        <li
                          key={werkproces.id}
                          className="flex flex-col space-y-3 p-4 rounded-md border bg-secondary/30"
                        >
                          <p className="font-medium">{getWerkprocesDisplayName(werkproces)}</p>
                           <div className="space-y-2">
                             <AssessmentRow studentId={student.id} werkprocesId={werkproces.id} assessments={proefexamen} type="proefexamen" />
                             <AssessmentRow studentId={student.id} werkprocesId={werkproces.id} assessments={examen} type="examen" />
                             <AssessmentRow studentId={student.id} werkprocesId={werkproces.id} assessments={herkansing} type="herkansing" />
                           </div>
                        </li>
                      );
                    })}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
