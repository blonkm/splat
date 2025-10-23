
'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { PlusCircle, ArrowUpDown, Upload } from 'lucide-react';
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
import { useCollection, useFirestore, useMemoFirebase, FirestorePermissionError, errorEmitter } from '@/firebase';
import { mockBeoordelingen, mockStudenten } from '@/lib/data';
import { Student } from '@/lib/types';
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
  const [isImporting, setIsImporting] = useState(false);
  const firestore = useFirestore();
  const { toast } = useToast();

  const studentenQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'studenten');
  }, [firestore]);
  
  const { data: studenten, isLoading } = useCollection<Student>(studentenQuery);

  const handleAddStudent = async (data: Omit<Student, 'id'>) => {
    if (!studentenQuery) return;
    try {
      // Use the student's ID from mock data if it exists, otherwise let firestore generate one.
      // This is not ideal for production, but works for this import scenario.
      const studentData = mockStudenten.find(s => s.email === data.email);
      if(studentData?.id && firestore) {
        // We use setDoc with a specific ID from the mock data
        await doc(firestore, 'studenten', studentData.id);
      } else {
         addDocumentNonBlocking(studentenQuery, data);
      }

      toast({
        title: 'Student Toegevoegd',
        description: `${data.voornaam} ${data.achternaam} is succesvol aan de database toegevoegd.`,
      });
      setIsFormOpen(false);
    } catch (error) {
      // This will now be handled by the non-blocking update's error handler
    }
  };

  const handleImportStudents = async () => {
    if (!firestore || isImporting) return;
    setIsImporting(true);

    try {
      const batch = writeBatch(firestore);
      const studentenCollectionRef = collection(firestore, 'studenten');

      mockStudenten.forEach(student => {
        const studentRef = doc(studentenCollectionRef, student.id);
        const { id, ...studentData } = student;
        batch.set(studentRef, studentData);
      });

      await batch.commit();

      toast({
        title: 'Import Succesvol',
        description: `${mockStudenten.length} studenten zijn geïmporteerd in de database.`,
      });
    } catch (error) {
        const contextualError = new FirestorePermissionError({
            operation: 'write', // Batch write can be considered a 'write' operation
            path: 'studenten', // The collection path
            requestResourceData: {info: `Batch import of ${mockStudenten.length} students.`}
        });
        errorEmitter.emit('permission-error', contextualError);
    } finally {
      setIsImporting(false);
    }
  };


  const studentsWithProgress = useMemo(() => {
    if (!studenten) return [];
    return studenten.map(student => {
      const studentBeoordelingen = mockBeoordelingen.filter(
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
  }, [studenten]);

  const sortedStudents = useMemo(() => {
    let sortableItems = [...studentsWithProgress];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (sortConfig.key === 'naam') {
          const nameA = `${a.achternaam}, ${a.voornaam}`;
          const nameB = `${b.achternaam}, ${b.voornaam}`;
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

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Studenten</h1>
        <div className="ml-auto flex items-center gap-2">
           {studenten && studenten.length === 0 && !isLoading && (
            <Button size="sm" className="h-8 gap-1" onClick={handleImportStudents} disabled={isImporting}>
              <Upload className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                {isImporting ? 'Importeren...' : 'Importeer Mock Studenten'}
              </span>
            </Button>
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

