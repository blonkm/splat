'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import { PlusCircle, ArrowUpDown, Upload, LogIn, Download, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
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
import { Student, Werkproces, Beoordeling, Kerntaak } from '@/lib/types';
import { collection, getDocs, writeBatch, doc } from 'firebase/firestore';
import { StudentForm } from './student-form';
import { useToast } from '@/hooks/use-toast';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useActiveUser } from '@/context/active-user-context';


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
  const [studentToDelete, setStudentToDelete] = useState<Student & { naam: string } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const firestore = useFirestore();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const { activeBeoordelaar } = useActiveUser();
  
  const { data: studenten, isLoading: isStudentenLoading, refetch: refetchStudenten } = useCollection<Student>(useMemoFirebase(() => firestore ? collection(firestore, 'studenten') : null, [firestore]));
  const { data: kerntaken, isLoading: isKerntakenLoading } = useCollection<Omit<Kerntaak, 'werkprocessen'>>(useMemoFirebase(() => firestore ? collection(firestore, 'kerntaken') : null, [firestore]));

  const [allWerkprocessen, setAllWerkprocessen] = useState<Werkproces[]>([]);
  const [allBeoordelingen, setAllBeoordelingen] = useState<Beoordeling[]>([]);
  const [isLoadingSubcollections, setIsLoadingSubcollections] = useState(true);

  useEffect(() => {
    if (!firestore || isKerntakenLoading || isStudentenLoading) return;

     const fetchAllSubcollections = async () => {
        setIsLoadingSubcollections(true);
        try {
            // Fetch Werkprocessen if kerntaken are loaded
            if (kerntaken) {
                const werkprocessenPromises = kerntaken.map(kt => getDocs(collection(firestore, `kerntaken/${kt.id}/werkprocessen`)));
                const werkprocessenSnapshots = await Promise.all(werkprocessenPromises);
                const fetchedWPs = werkprocessenSnapshots.flatMap(snap => snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Werkproces)));
                setAllWerkprocessen(fetchedWPs);
            } else {
                setAllWerkprocessen([]);
            }

            // Fetch Beoordelingen if studenten are loaded
            if (studenten) {
                if (studenten.length > 0) {
                    const beoordelingenPromises = studenten.map(s => getDocs(collection(firestore, `studenten/${s.id}/beoordelingen`)));
                    const beoordelingenSnapshots = await Promise.all(beoordelingenPromises);
                    const fetchedBeoordelingen = beoordelingenSnapshots.flatMap(snap => snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Beoordeling)));
                    setAllBeoordelingen(fetchedBeoordelingen);
                } else {
                    setAllBeoordelingen([]);
                }
            } else {
                setAllBeoordelingen([]);
            }
        } catch (error) {
            console.error("Error fetching subcollections on studenten page:", error);
            toast({ variant: 'destructive', title: 'Fout bij laden', description: 'Kon niet alle benodigde data ophalen.'});
        } finally {
            setIsLoadingSubcollections(false);
        }
    };
    
    fetchAllSubcollections();

  }, [firestore, kerntaken, studenten, isKerntakenLoading, isStudentenLoading, toast]);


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

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !firestore) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target?.result;
      if (typeof text !== 'string') return;

      const rows = text.split(/\r?\n/).filter(row => row.trim() !== '');
      const header = rows.shift()?.toLowerCase().split(',').map(h => h.trim().replace(/"/g, ''));
      
      if (!header || !['voornaam', 'achternaam', 'email', 'klas'].every(h => header.includes(h))) {
        toast({
          variant: "destructive",
          title: "Import Mislukt",
          description: "CSV-bestand moet de kolommen 'voornaam', 'achternaam', 'email', en 'klas' bevatten.",
        });
        return;
      }

      const batch = writeBatch(firestore);
      let studentCount = 0;

      rows.forEach(row => {
        const values = row.split(',');
        const studentData: { [key: string]: string } = {};
        header.forEach((key, index) => {
          studentData[key] = values[index]?.trim().replace(/"/g, '');
        });

        const newStudent: Omit<Student, 'id'> = {
          voornaam: studentData.voornaam,
          achternaam: studentData.achternaam,
          email: studentData.email,
          klas: studentData.klas,
        };
        
        if (newStudent.voornaam && newStudent.achternaam && newStudent.email && newStudent.klas) {
            const studentRef = doc(collection(firestore, 'studenten'));
            batch.set(studentRef, newStudent);
            studentCount++;
        }
      });
      
      try {
        await batch.commit();
        toast({
          title: "Import Succesvol",
          description: `${studentCount} studenten zijn toegevoegd aan de database.`,
        });
        refetchStudenten(); // Refresh the student list
      } catch (error) {
        console.error("Error importing students:", error);
        toast({
          variant: "destructive",
          title: "Import Mislukt",
          description: "Er is een fout opgetreden bij het importeren van de studenten.",
        });
      }
    };
    reader.readAsText(file);
    // Reset file input
    if(fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleExportAll = () => {
    if (!studenten || studenten.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Geen studenten gevonden',
        description: 'Er is geen data om te exporteren.',
      });
      return;
    }

    const headers = ['id', 'voornaam', 'achternaam', 'email', 'klas'];
    const csvRows = [headers.join(',')];

    studenten.forEach(student => {
      const row = [
        `"${student.id}"`,
        `"${student.voornaam}"`,
        `"${student.achternaam}"`,
        `"${student.email}"`,
        `"${student.klas}"`,
      ];
      csvRows.push(row.join(','));
    });

    const csvString = csvRows.join('\r\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `studenten_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
        title: 'Export Succesvol',
        description: `${studenten.length} studenten geëxporteerd naar CSV.`,
    });
  };

  const studentsWithProgress = useMemo(() => {
    if (!studenten || allWerkprocessen.length === 0) return [];
    
    const totalProcessen = allWerkprocessen.length;

    return studenten.map(student => {
      const studentBeoordelingen = allBeoordelingen.filter(b => b.studentId === student.id);
      
      const afgerondeProcessen = new Set(
        studentBeoordelingen
          .filter(b => b.type === 'gezamenlijk' && b.status !== 'concept')
          .map(b => b.werkprocesId)
      ).size;
      
      const progress = totalProcessen > 0 ? (afgerondeProcessen / totalProcessen) * 100 : 0;
      
      return { ...student, id: student.id, progress, naam: `${student.voornaam} ${student.achternaam}` };
    });
  }, [studenten, allWerkprocessen, allBeoordelingen]);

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
  
  const handleDeleteStudent = async () => {
    if (!studentToDelete || !firestore) return;

    setIsDeleting(true);
    const studentName = studentToDelete.naam;
    const studentId = studentToDelete.id;

    try {
        const batch = writeBatch(firestore);

        // 1. Find and delete all beoordelingen
        const beoordelingenRef = collection(firestore, `studenten/${studentId}/beoordelingen`);
        const beoordelingenSnapshot = await getDocs(beoordelingenRef);
        beoordelingenSnapshot.forEach(doc => {
            batch.delete(doc.ref);
        });

        // 2. Delete the student document
        const studentRef = doc(firestore, 'studenten', studentId);
        batch.delete(studentRef);

        // 3. Commit the batch
        await batch.commit();

        toast({
            title: 'Student Verwijderd',
            description: `${studentName} en alle bijbehorende beoordelingen zijn verwijderd.`,
        });
        
    } catch (error) {
        console.error("Error deleting student and their data:", error);
        toast({
            variant: "destructive",
            title: "Verwijderen Mislukt",
            description: `Kon ${studentName} niet verwijderen. Probeer het opnieuw.`
        });
    } finally {
        setIsDeleting(false);
        setStudentToDelete(null);
    }
  };

  const isLoading = isUserLoading || isStudentenLoading || isKerntakenLoading || isLoadingSubcollections;

  if (!user && !isUserLoading || !activeBeoordelaar) {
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
            <p className="mb-4 text-muted-foreground">Selecteer een gebruiker om de lijst met studenten te zien en te beheren.</p>
             <Button asChild>
                <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    Selecteer Gebruiker
                </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
       <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
        accept=".csv"
      />
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Studenten</h1>
        <div className="ml-auto flex items-center gap-2">
           <Button size="sm" variant="outline" className="h-8 gap-1" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Importeer (CSV)
            </span>
          </Button>
          <Button size="sm" variant="outline" className="h-8 gap-1" onClick={handleExportAll}>
            <Download className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Exporteer (CSV)
            </span>
          </Button>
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
                        <TableCell className="text-right space-x-2">
                            <Button asChild variant="outline" size="sm">
                                <Link href={`/beoordelen/eigen?studentId=${student.id}`}>Beoordeel</Link>
                            </Button>
                            {activeBeoordelaar?.rol === 'examenfunctionaris' && (
                                <Button variant="destructive" size="sm" onClick={() => setStudentToDelete(student)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            )}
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

      <AlertDialog open={!!studentToDelete} onOpenChange={(open) => !open && setStudentToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Weet u het zeker?</AlertDialogTitle>
            <AlertDialogDescription>
                Deze actie kan niet ongedaan worden gemaakt. Dit zal de student <strong>{studentToDelete?.naam}</strong> en al hun bijbehorende beoordelingen permanent verwijderen.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setStudentToDelete(null)} disabled={isDeleting}>Annuleren</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteStudent} disabled={isDeleting} className="bg-destructive hover:bg-destructive/90">
              {isDeleting ? 'Verwijderen...' : 'Ja, verwijder student'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
