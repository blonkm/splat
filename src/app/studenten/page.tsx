
'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { PlusCircle, ArrowUpDown, Upload, LogIn, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { mockBeoordelingen, mockStudenten } from '@/lib/data';
import { Student, Beoordeling } from '@/lib/types';
import { collection, writeBatch, doc } from 'firebase/firestore';
import { StudentForm } from './student-form';
import { useToast } from '@/hooks/use-toast';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';


type SortKey = 'naam' | 'progress';
type SortDirection = 'ascending' | 'descending';

function StudentenTableSkeleton() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead><Skeleton className="h-6 w-24" /></TableHead>
          <TableHead className="hidden md:table-cell"><Skeleton className="h-6 w-24" /></TableHead>
          <TableHead><Skeleton className="h-6 w-24" /></TableHead>
          <TableHead><span className="sr-only">Acties</span></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[...Array(5)].map((_, i) => (
          <TableRow key={i}>
            <TableCell><Skeleton className="h-5 w-32" /></TableCell>
            <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-48" /></TableCell>
            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
            <TableCell className="text-right"><Skeleton className="h-8 w-20" /></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}


export default function StudentenPage() {
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection } | null>({ key: 'naam', direction: 'ascending' });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isImportingStudents, setIsImportingStudents] = useState(false);
  const [isImportingBeoordelingen, setIsImportingBeoordelingen] = useState(false);
  const firestore = useFirestore();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  
  const studentenQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'studenten');
  }, [firestore]);
  
  const { data: studenten, isLoading: isStudentenLoading } = useCollection<Student>(studentenQuery);

  const beoordelingenQuery = useMemoFirebase(() => {
    if(!firestore) return null;
    // This is not efficient, but for the sake of calculating progress on this page,
    // we fetch all beoordelingen. A better approach in a real app would be to
    // have a top-level collection or denormalize progress onto the student document.
    return collection(firestore, 'beoordelingen');
  }, [firestore]);

  const { data: allBeoordelingen } = useCollection<Beoordeling>(beoordelingenQuery)

  const handleAddStudent = async (data: Omit<Student, 'id'>) => {
    if (!firestore || !user) return;
    try {
      const studentenQuery = collection(firestore, 'studenten');
      addDocumentNonBlocking(studentenQuery, data);
      
      toast({
        title: 'Student Toegevoegd',
        description: `${data.voornaam} ${data.achternaam} is succesvol aan de database toegevoegd.`,
      });
      setIsFormOpen(false);
    } catch (error) {
       console.error("Error adding student:", error);
       toast({
        variant: "destructive",
        title: "Toevoegen Mislukt",
        description: "De student kon niet worden toegevoegd."
       });
    }
  };

  const handleImportStudents = async () => {
    if (!firestore || isImportingStudents) return;
    setIsImportingStudents(true);

    try {
      const batch = writeBatch(firestore);
      const studentenCollectionRef = collection(firestore, 'studenten');

      mockStudenten.forEach(student => {
        const { id, ...studentData } = student;
        const studentRef = doc(studentenCollectionRef, id);
        batch.set(studentRef, studentData);
      });

      await batch.commit();

      toast({
        title: 'Import Studenten Succesvol',
        description: `${mockStudenten.length} studenten zijn geïmporteerd.`,
      });
    } catch (error) {
        console.error("Fout bij importeren studenten:", error);
        toast({
            variant: "destructive",
            title: "Import Studenten Mislukt",
            description: "De studenten konden niet worden geïmporteerd."
        })
    } finally {
      setIsImportingStudents(false);
    }
  };
  
  const handleImportBeoordelingen = async () => {
    if (!firestore || isImportingBeoordelingen) return;
    setIsImportingBeoordelingen(true);

    try {
        const batch = writeBatch(firestore);
        
        mockBeoordelingen.forEach(beoordeling => {
            const { id, studentId, ...beoordelingData } = beoordeling;
            const beoordelingRef = doc(firestore, 'studenten', studentId, 'beoordelingen', id);
            batch.set(beoordelingRef, beoordelingData);
        });

        await batch.commit();

        toast({
            title: 'Import Beoordelingen Succesvol',
            description: `${mockBeoordelingen.length} beoordelingen zijn geïmporteerd.`
        });
    } catch (error) {
        console.error("Fout bij importeren beoordelingen:", error);
        toast({
            variant: "destructive",
            title: "Import Beoordelingen Mislukt",
            description: "De beoordelingen konden niet worden geïmporteerd."
        });
    } finally {
        setIsImportingBeoordelingen(false);
    }
  }


  const studentsWithProgress = useMemo(() => {
    if (!studenten) return [];
    // Use allBeoordelingen from Firestore if available, otherwise fallback to mock data for progress calculation
    const beoordelingenSource = allBeoordelingen || mockBeoordelingen; 
    return studenten.map(student => {
      const studentBeoordelingen = beoordelingenSource.filter(
        (b) => b.studentId === student.id
      );
      const progress =
        studentBeoordelingen.length > 0
          ? (studentBeoordelingen.filter((b) => b.eindcijfer >= 5.5).length /
              studentBeoordelingen.length) *
            100
          : 0;
      return { ...student, progress, naam: `${student.voornaam} ${student.achternaam}` };
    });
  }, [studenten, allBeoordelingen]);

  const sortedStudents = useMemo(() => {
    let sortableItems = [...studentsWithProgress];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (sortConfig.key === 'naam') {
           const nameA = a.naam;
           const nameB = b.naam;
           if (nameA < nameB) {
              return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (nameA > nameB) {
              return sortConfig.direction === 'ascending' ? 1 : -1;
            }
            return 0;
        }

        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [studentsWithProgress, sortConfig]);

  const requestSort = (key: SortKey) => {
    let direction: SortDirection = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  const getSortIndicator = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ArrowUpDown className="ml-2 h-4 w-4 opacity-50" />;
    }
    return sortConfig.direction === 'ascending' ? (
      <ArrowUpDown className="ml-2 h-4 w-4" />
    ) : (
      <ArrowUpDown className="ml-2 h-4 w-4" />
    );
  };
  
  const isLoading = isUserLoading || isStudentenLoading;
  const isExamenfunctionaris = user && !user.isAnonymous;

  if (!user && !isUserLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <Card className="w-full max-w-md">
           <CardHeader>
            <CardTitle className="font-headline">Studentenoverzicht</CardTitle>
            <CardDescription>
              U moet ingelogd zijn om deze pagina te bekijken.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">Log in om de lijst met studenten te zien en te beheren.</p>
             <Button asChild>
                <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    Inloggen
                </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Studenten</h1>
        <div className="ml-auto flex items-center gap-2">
           {isExamenfunctionaris && (
            <>
              <Button size="sm" className="h-8 gap-1" onClick={handleImportStudents} disabled={isImportingStudents}>
                <Upload className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  {isImportingStudents ? 'Bezig...' : 'Importeer Studenten'}
                </span>
              </Button>
               <Button size="sm" className="h-8 gap-1" onClick={handleImportBeoordelingen} disabled={isImportingBeoordelingen}>
                <ClipboardCheck className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  {isImportingBeoordelingen ? 'Bezig...' : 'Importeer Beoordelingen'}
                </span>
              </Button>
            </>
          )}
          <Button size="sm" className="h-8 gap-1" onClick={() => setIsFormOpen(true)}>
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Nieuwe Student
            </span>
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Overzicht Studenten</CardTitle>
          <CardDescription>
            Een lijst van alle studenten in het systeem. Klik op de kolomkop om te sorteren.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {isLoading ? <StudentenTableSkeleton /> : (
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>
                    <Button variant="ghost" onClick={() => requestSort('naam')} className="px-0">
                        Naam
                        {getSortIndicator('naam')}
                    </Button>
                    </TableHead>
                    <TableHead className="hidden md:table-cell">Email</TableHead>
                    <TableHead>
                    <Button variant="ghost" onClick={() => requestSort('progress')} className="px-0">
                        Voortgang
                        {getSortIndicator('progress')}
                    </Button>
                    </TableHead>
                    <TableHead>
                    <span className="sr-only">Acties</span>
                    </TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {sortedStudents.map((student) => {
                    return (
                    <TableRow key={student.id}>
                        <TableCell className="font-medium">
                        <Link href={`/studenten/${student.id}`} className="hover:underline">
                            {student.naam}
                        </Link>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                        {student.email}
                        </TableCell>
                        <TableCell>
                        <div className="flex items-center gap-2">
                            <Progress value={student.progress} className="h-2 w-24" />
                            <span className="text-xs text-muted-foreground">{Math.round(student.progress)}%</span>
                        </div>
                        </TableCell>
                        <TableCell className="text-right">
                        <Button asChild variant="outline" size="sm">
                            <Link href={`/beoordelen/eigen?studentId=${student.id}`}>Beoordeel</Link>
                            </Button>
                        </TableCell>
                    </TableRow>
                    );
                })}
                </TableBody>
            </Table>
            )}
        </CardContent>
      </Card>
      
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Nieuwe Student Toevoegen</DialogTitle>
            <DialogDescription>
              Voer de gegevens van de nieuwe student in. Klik op opslaan als je klaar bent.
            </DialogDescription>
          </DialogHeader>
          <StudentForm onSubmit={handleAddStudent} onCancel={() => setIsFormOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}

    