'use client';

import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { User, Mail, PlusCircle, FileWarning, Download, MessageSquare, Calendar, Loader2 } from 'lucide-react';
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
import { Badge } from '@/components/ui/badge';
import { mockKerntaken, mockBeoordelaars } from '@/lib/data';
import { useUser, useDoc, useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { useMemo } from 'react';
import type { Beoordeling, ExamenType, Werkproces, Kerntaak, Student, Criterium } from '@/lib/types';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { doc, collection } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

type StudentProfilePageProps = {
  params: Promise<{
    id: string;
  }>;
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

function getBeoordelingenForWerkproces(studentBeoordelingen: Beoordeling[], werkprocesId: string) {
    const proefexamen = studentBeoordelingen.filter(b => b.werkprocesId === werkprocesId && b.examenType === 'proefexamen');
    const examen = studentBeoordelingen.filter(b => b.werkprocesId === werkprocesId && b.examenType === 'examen');
    const herkansing = studentBeoordelingen.filter(b => b.werkprocesId === werkprocesId && b.examenType === 'herkansing');
    return { proefexamen, examen, herkansing };
}

function AssessmentRow({ studentId, werkprocesId, assessments, type }: { studentId: string, werkprocesId: string, assessments: Beoordeling[], type: ExamenType }) {
    const gezamenlijkeBeoordeling = assessments.find(b => b.type === 'gezamenlijk');
    const individueleBeoordelingen = assessments.filter(b => b.type === 'individueel');
    const displayBeoordeling = gezamenlijkeBeoordeling || individueleBeoordelingen[0];

    const getButtonLink = () => {
        const params = `?studentId=${studentId}&werkprocesId=${werkprocesId}&examenType=${type}`;
        if (gezamenlijkeBeoordeling || individueleBeoordelingen.length >= 2) {
             return `/beoordelen/gezamenlijk${params}`;
        }
        if (individueleBeoordelingen.length > 0) {
            return `/beoordelen/eigen${params}`;
        }
        return `/beoordelen/eigen${params}`;
    }
    
    const getButtonText = () => {
        if (displayBeoordeling) return 'Details';
        return 'Start Beoordeling';
    }


    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 rounded-md bg-secondary/50">
            <div>
                <p className="font-medium capitalize">{type}</p>
                <div className="text-xs text-muted-foreground flex items-center gap-2">
                    <span>{gezamenlijkeBeoordeling ? 'Definitief beoordeeld' : `${individueleBeoordelingen.length} / 2 individuele beoordelingen`}</span>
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
                        <Badge variant={getStatusVariant(displayBeoordeling.status)} className="w-20 justify-center">
                            {displayBeoordeling.status}
                        </Badge>
                        <Badge variant={getGradeColor(displayBeoordeling.eindcijfer)} className="w-16 justify-center py-1 text-sm">
                            {displayBeoordeling.eindcijfer.toFixed(1)}
                        </Badge>
                    </>
                ) : (
                    <Badge variant="outline" className="w-16 justify-center py-1 text-sm">N.v.t.</Badge>
                )}
                <Button asChild variant="outline" size="sm">
                    <Link href={getButtonLink()}>
                       {getButtonText()}
                    </Link>
                </Button>
            </div>
        </div>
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

export default function StudentProfilePage({ params }: StudentProfilePageProps) {
  const { user } = useUser();
  const firestore = useFirestore();
  
  const resolvedParams = use(params);
  const studentId = resolvedParams.id;
  
  const studentDocRef = useMemoFirebase(() => {
    if (!firestore || !studentId) return null;
    return doc(firestore, `studenten/${studentId}`);
  }, [firestore, studentId]);

  const { data: student, isLoading: isStudentLoading } = useDoc<Student>(studentDocRef);
  
  const beoordelingenQuery = useMemoFirebase(() => {
    if (!firestore || !user || !studentId) return null;
    const basePath = `studenten/${studentId}/beoordelingen`;
    if (!user.isAnonymous) {
      return collection(firestore, basePath);
    }
    return collection(firestore, basePath);
  }, [firestore, user, studentId]);

  const { data: studentBeoordelingen, isLoading: areBeoordelingenLoading } = useCollection<Beoordeling>(beoordelingenQuery);


  const findWerkprocesAndKerntaak = (werkprocesId: string): { werkproces?: Werkproces, kerntaak?: Kerntaak, criteria?: Criterium[] } => {
    for (const kerntaak of mockKerntaken) {
        const werkproces = kerntaak.werkprocessen.find(wp => wp.id === werkprocesId);
        if (werkproces) {
            return { werkproces, kerntaak, criteria: werkproces.criteria };
        }
    }
    return { werkproces: undefined, kerntaak: undefined, criteria: undefined };
  }
  
  const escapeCSV = (str: string | number | undefined | null) => {
      if (str === null || str === undefined) return '""';
      const stringVal = String(str);
      if (stringVal.includes('"') || stringVal.includes(',')) {
          return `"${stringVal.replace(/"/g, '""')}"`;
      }
      return `"${stringVal}"`;
  };

  const downloadCSV = (csvString: string, filename: string) => {
    const blob = new Blob([`\uFEFF${csvString}`], { type: 'text/csv;charset=utf-8;' }); // Add BOM for Excel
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
      'Beoordeling ID', 'Beoordeling Type', 'Beoordeling Status', 'Beoordeling Datum', 'Afname Datum', 'Beoordelaars', 'Eindcijfer',
      'Criterium ID', 'Criterium Omschrijving', 'Score', 'Criterium Opmerking', 'Algemene Opmerking'
    ];
    
    const csvRows = [headers.join(',')];

    studentBeoordelingen.forEach(beoordeling => {
      const { werkproces, kerntaak, criteria } = findWerkprocesAndKerntaak(beoordeling.werkprocesId);
      if (!werkproces || !kerntaak || !criteria) return;

      const beoordelaarsNamen = beoordeling.beoordelaarIds
        .map(id => mockBeoordelaars.find(b => b.id === id)?.naam || id)
        .join('; ');

      if (Object.keys(beoordeling.scores).length === 0) {
        // Create a row even if there are no scores, to show the assessment exists
        const row = [
              escapeCSV(student.id), escapeCSV(student.voornaam), escapeCSV(student.achternaam), escapeCSV(student.email), escapeCSV(student.klas),
              escapeCSV(kerntaak.id), escapeCSV(kerntaak.naam), escapeCSV(werkproces.id), escapeCSV(werkproces.naam), escapeCSV(beoordeling.examenType),
              escapeCSV(beoordeling.id), escapeCSV(beoordeling.type), escapeCSV(beoordeling.status), escapeCSV(new Date(beoordeling.datum).toLocaleString('nl-NL')),
              escapeCSV(beoordeling.afnameDatum ? new Date(beoordeling.afnameDatum).toLocaleDateString('nl-NL') : ''), escapeCSV(beoordelaarsNamen),
              escapeCSV(beoordeling.eindcijfer.toFixed(1)), '', '', '', '', escapeCSV(beoordeling.opmerking)
          ];
          csvRows.push(row.join(','));
      } else {
        Object.entries(beoordeling.scores).forEach(([criteriumId, scoreData]) => {
            const criteriumInfo = criteria.find(c => c.id === criteriumId);
            const row = [
                escapeCSV(student.id), escapeCSV(student.voornaam), escapeCSV(student.achternaam), escapeCSV(student.email), escapeCSV(student.klas),
                escapeCSV(kerntaak.id), escapeCSV(kerntaak.naam), escapeCSV(werkproces.id), escapeCSV(werkproces.naam), escapeCSV(beoordeling.examenType),
                escapeCSV(beoordeling.id), escapeCSV(beoordeling.type), escapeCSV(beoordeling.status), escapeCSV(new Date(beoordeling.datum).toLocaleString('nl-NL')),
                escapeCSV(beoordeling.afnameDatum ? new Date(beoordeling.afnameDatum).toLocaleDateString('nl-NL') : ''), escapeCSV(beoordelaarsNamen),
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
        'Status', 'Eindcijfer', 'Afname Datum', 'Beoordelaars'
      ];
      const csvRows = [headers.join(',')];

      // Group assessments by werkproces and examentype to find the final one
      const finalAssessments = new Map<string, Beoordeling>();
      studentBeoordelingen.forEach(b => {
          const key = `${b.werkprocesId}-${b.examenType}`;
          const existing = finalAssessments.get(key);
          // A joint assessment is always final. Otherwise, take the most recent one.
          if (b.type === 'gezamenlijk' || !existing || (existing.type !== 'gezamenlijk' && new Date(b.datum) > new Date(existing.datum))) {
              finalAssessments.set(key, b);
          }
      });
      
      finalAssessments.forEach(beoordeling => {
          const { werkproces, kerntaak } = findWerkprocesAndKerntaak(beoordeling.werkprocesId);
          if (!werkproces || !kerntaak) return;

          const beoordelaarsNamen = beoordeling.beoordelaarIds
            .map(id => mockBeoordelaars.find(b => b.id === id)?.naam || id)
            .join('; ');
          
          const row = [
            escapeCSV(student.id), escapeCSV(student.voornaam), escapeCSV(student.achternaam),
            escapeCSV(kerntaak.id), escapeCSV(kerntaak.naam), escapeCSV(werkproces.id), escapeCSV(werkproces.naam), escapeCSV(beoordeling.examenType),
            escapeCSV(beoordeling.status), escapeCSV(beoordeling.eindcijfer.toFixed(1)),
            escapeCSV(beoordeling.afnameDatum ? new Date(beoordeling.afnameDatum).toLocaleDateString('nl-NL') : ''),
            escapeCSV(beoordelaarsNamen)
          ];
          csvRows.push(row.join(','));
      });
      
      const csvString = csvRows.join('\r\n');
      downloadCSV(csvString, `resultaten_eindcijfers_${student.id}.csv`);
  };
  
  if (!user) {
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

  if (isStudentLoading || areBeoordelingenLoading) {
    return <StudentProfileSkeleton />;
  }
  
  if (!student && !isStudentLoading) {
    notFound();
  }

  const getWerkprocesDisplayName = (wp: Werkproces, kt: Kerntaak) => {
    return `${wp.id} ${wp.naam} (${kt.naam})`;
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
          {studentBeoordelingen === null ? (
            <div className="flex items-center justify-center h-48 text-center text-muted-foreground">
                <p>Beoordelingen worden geladen...</p>
            </div>
          ) : studentBeoordelingen.length === 0 ? (
            <div className="flex items-center justify-center h-48 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                <p>Er zijn nog geen beoordelingen ingevoerd voor deze student.</p>
            </div>
          ) : (
          <Accordion type="multiple" defaultValue={mockKerntaken.map(kt => kt.id)} className="w-full">
            {mockKerntaken.map((kerntaak) => (
              <AccordionItem value={kerntaak.id} key={kerntaak.id}>
                <AccordionTrigger className="font-semibold text-base font-headline hover:no-underline">
                  {kerntaak.naam}
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-4 pt-2">
                    {kerntaak.werkprocessen.map((werkproces) => {
                      const { proefexamen, examen, herkansing } = getBeoordelingenForWerkproces(studentBeoordelingen, werkproces.id);

                      return (
                        <li
                          key={werkproces.id}
                          className="flex flex-col space-y-3 p-4 rounded-md border bg-secondary/30"
                        >
                          <p className="font-medium">{getWerkprocesDisplayName(werkproces, kerntaak)}</p>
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
