
'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { PlusCircle, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { mockBeoordelingen } from '@/lib/data';
import { Student } from '@/lib/types';
import { collection } from 'firebase/firestore';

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
  const firestore = useFirestore();

  const studentenQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'studenten');
  }, [firestore]);
  
  const { data: studenten, isLoading } = useCollection<Student>(studentenQuery);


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
      return { ...student, progress };
    });
  }, [studenten]);

  const sortedStudents = useMemo(() => {
    let sortableItems = [...studentsWithProgress];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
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
          <Button size="sm" className="h-8 gap-1">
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
    </>
  );
}

