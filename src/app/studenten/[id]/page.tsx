
'use client';

import { use, useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { User, Mail, PlusCircle, FileWarning, Download, RefreshCw } from 'lucide-react';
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
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useUser, useDoc, useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import type { Beoordeling, Werkproces, Kerntaak, Student, Criterium } from '@/lib/types';
import { doc, collection, getDocs, onSnapshot } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { AssessmentRow } from './assessment-row';

type StudentProfilePageProps = {
  params: Promise<{ id: string }>;  
};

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
