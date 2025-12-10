'use client';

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
import { Badge } from '@/components/ui/badge';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Users,
  ClipboardCheck,
  GraduationCap,
  CheckCircle,
  Edit,
  LogIn,
} from 'lucide-react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useMemo, useState, useEffect } from 'react';
import Image from 'next/image';
import { Kerntaak, Beoordeling, Werkproces, Student } from '@/lib/types';
import { collection, collectionGroup, getDocs, query, where } from 'firebase/firestore';
import { useActiveUser } from '@/context/active-user-context';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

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

type WerkprocesWithKerntaakId = Werkproces & { kerntaakId: string; kerntaakNaam: string };

function LoggedInDashboard() {
  const { user } = useUser();
  const { activeBeoordelaar } = useActiveUser();
  const firestore = useFirestore();

  const { data: studenten, isLoading: isStudentenLoading } = useCollection<Student>(useMemoFirebase(() => (firestore && user) ? collection(firestore, 'studenten') : null, [firestore, user]));
  const { data: kerntaken, isLoading: isKerntakenLoading } = useCollection<Omit<Kerntaak, 'werkprocessen'>>(useMemoFirebase(() => (firestore && user) ? collection(firestore, 'kerntaken') : null, [firestore, user]));
  
  const [allWerkprocessen, setAllWerkprocessen] = useState<WerkprocesWithKerntaakId[]>([]);
  const [isLoadingWerkprocessen, setIsLoadingWerkprocessen] = useState(true);

  const [allBeoordelingen, setAllBeoordelingen] = useState<Beoordeling[]>([]);
  const [isLoadingBeoordelingen, setIsLoadingBeoordelingen] = useState(true);
  
  // Robustly fetch subcollections after main collections are loaded
  useEffect(() => {
    if (!firestore || isKerntakenLoading || isStudentenLoading) return;

    const fetchAllData = async () => {
      // Step 1: Fetch Werkprocessen if kerntaken are available
      if (kerntaken) {
        setIsLoadingWerkprocessen(true);
        try {
            const werkprocessenPromises = kerntaken.map(async (kt) => {
                const werkprocessenSnapshot = await getDocs(collection(firestore, `kerntaken/${kt.id}/werkprocessen`));
                return werkprocessenSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), kerntaakId: kt.id, kerntaakNaam: kt.naam } as WerkprocesWithKerntaakId));
            });
            const werkprocessenArrays = await Promise.all(werkprocessenPromises);
            setAllWerkprocessen(werkprocessenArrays.flat());
        } catch (error) {
            console.error("Failed to fetch werkprocessen:", error);
        } finally {
            setIsLoadingWerkprocessen(false);
        }
      }

      // Step 2: Fetch Beoordelingen if studenten are available
      if (studenten) {
        setIsLoadingBeoordelingen(true);
         try {
            if (studenten.length === 0) {
                setAllBeoordelingen([]);
            } else {
                const beoordelingenPromises = studenten.map(s => getDocs(collection(firestore, `studenten/${s.id}/beoordelingen`)));
                const snapshots = await Promise.all(beoordelingenPromises);
                const all = snapshots.flatMap(snapshot => snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Beoordeling)));
                setAllBeoordelingen(all);
            }
        } catch (error) {
            console.error("Failed to fetch beoordelingen:", error);
        } finally {
            setIsLoadingBeoordelingen(false);
        }
      }
    };

    fetchAllData();
  }, [firestore, studenten, kerntaken, isStudentenLoading, isKerntakenLoading]);
  
  const { conceptCount, definitiefCount, ingevoerdCount } = useMemo(() => {
    return {
      conceptCount: allBeoordelingen.filter(b => b.status === 'concept').length,
      definitiefCount: allBeoordelingen.filter(b => b.status === 'definitief').length,
      ingevoerdCount: allBeoordelingen.filter(b => b.status === 'ingevoerd').length,
    }
  }, [allBeoordelingen]);

  const filteredBeoordelingen = useMemo(() => {
    if (!user || !activeBeoordelaar) return [];
    // Show all if 'examenfunctionaris'
    if (activeBeoordelaar.rol === 'examenfunctionaris') {
      return allBeoordelingen;
    }
    // Filter for 'docent'
    return allBeoordelingen.filter(b => b.beoordelaarIds.includes(activeBeoordelaar.id));
  }, [user, activeBeoordelaar, allBeoordelingen]);


  const averageGrade = (
    filteredBeoordelingen.reduce((acc, b) => acc + b.eindcijfer, 0) /
    (filteredBeoordelingen.length || 1)
  ).toFixed(1);

  const getWerkprocesDisplayName = (werkproces: Werkproces) => {
    return `${werkproces.id} ${werkproces.naam}`;
  }

  const findWerkprocesAndKerntaak = (werkprocesId: string) => {
    const werkproces = allWerkprocessen.find(wp => wp.id === werkprocesId);
    return { werkproces, kerntaak: werkproces ? { id: werkproces.kerntaakId, naam: werkproces.kerntaakNaam } as Kerntaak : undefined };
  }

  const chartData = useMemo(() => {
    if (!kerntaken || !allBeoordelingen) return [];
    
    return kerntaken.map(kerntaak => {
        const werkprocessenInKerntaak = allWerkprocessen.filter(wp => wp.kerntaakId === kerntaak.id);
        const werkprocesIds = werkprocessenInKerntaak.map(wp => wp.id);
        
        const beoordelingenForKerntaak = allBeoordelingen.filter(b => werkprocesIds.includes(b.werkprocesId));
        
        const voldoendes = beoordelingenForKerntaak.filter(b => b.eindcijfer >= 5.5).length;
        const onvoldoendes = beoordelingenForKerntaak.filter(b => b.eindcijfer < 5.5).length;

        return {
            name: kerntaak.naam,
            'Voldoendes': voldoendes,
            'Onvoldoendes': onvoldoendes,
        };
    });
  }, [kerntaken, allWerkprocessen, allBeoordelingen]);

  const isLoading = isStudentenLoading || isKerntakenLoading || isLoadingWerkprocessen || isLoadingBeoordelingen;

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
     <div className="grid flex-1 items-start gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Totaal Studenten
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
              {studenten?.length ?? 0}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Beoordelingsstatus</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             <div className="text-2xl font-bold font-headline">
              {`${definitiefCount + ingevoerdCount} / ${allBeoordelingen.length}`}
            </div>
            <div className="text-xs text-muted-foreground space-y-1 mt-1">
                <div className="flex items-center gap-2"><Edit className="h-3 w-3"/><span>{conceptCount} in concept</span></div>
                <div className="flex items-center gap-2"><CheckCircle className="h-3 w-3 text-green-600"/><span>{definitiefCount} definitief, {ingevoerdCount} ingevoerd</span></div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Mijn Gemiddeld Cijfer
            </CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
              {filteredBeoordelingen.length > 0 ? averageGrade : 'N/A'}
            </div>
            <p className="text-xs text-muted-foreground">
              Gebaseerd op {filteredBeoordelingen.length} beoordelingen
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Mijn Recente Beoordelingen</CardTitle>
            <CardDescription>
              De laatste 5 beoordelingen die jij hebt ingevoerd.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Werkproces</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Cijfer</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBeoordelingen
                  .sort((a, b) => new Date(b.datum).getTime() - new Date(a.datum).getTime())
                  .slice(0, 5)
                  .map((beoordeling) => {
                    const student = studenten?.find(
                      (s) => s.id === beoordeling.studentId
                    );
                    const { werkproces } = findWerkprocesAndKerntaak(beoordeling.werkprocesId);
                    
                    return (
                      <TableRow key={beoordeling.id}>
                        <TableCell className="font-medium">
                          {student ? `${student.voornaam} ${student.achternaam}` : 'Onbekende Student'}
                        </TableCell>
                        <TableCell>
                          {werkproces ? getWerkprocesDisplayName(werkproces) : 'Onbekend'}
                        </TableCell>
                        <TableCell>
                           <Badge variant={getStatusVariant(beoordeling.status || 'concept')}>
                              {beoordeling.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge
                            variant={getGradeColor(beoordeling.eindcijfer)}
                            className="w-10 justify-center"
                          >
                            {beoordeling.eindcijfer.toFixed(1)}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Resultaten per Kerntaak</CardTitle>
            <CardDescription>
              Aantal voldoende en onvoldoende resultaten per kerntaak (alle data).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={chartData}
                margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                  }}
                />
                <Legend iconSize={10} wrapperStyle={{ fontSize: '0.8rem' }}/>
                <Bar
                  dataKey="Voldoendes"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="Onvoldoendes"
                  fill="hsl(var(--destructive) / 0.5)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function LoggedOutDashboard() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <Image 
          src="/images/logo.png"
          alt="SPLAT Logo" 
          width={128} 
          height={128} 
          className="h-32 w-32" />
        <span className="font-semibold text-xl mt-2">SPLAT</span>
      <h2 className="mt-6 text-xl font-semibold text-foreground">Welkom bij de SPL Administratie Tool (SPLAT)</h2>
      <p className="text-muted-foreground mt-2">Selecteer een gebruiker om te beginnen met het invoeren van beoordelingen.</p>
        <Button asChild className="mt-6">
        <Link href="/login">
            <LogIn className="mr-2 h-4 w-4" />
            Login
        </Link>
        </Button>
    </div>
  )
}

function DashboardSkeleton() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <Card><CardHeader><Skeleton className="h-5 w-24" /></CardHeader><CardContent><Skeleton className="h-8 w-16" /></CardContent></Card>
        <Card><CardHeader><Skeleton className="h-5 w-32" /></CardHeader><CardContent><Skeleton className="h-8 w-24" /></CardContent></Card>
        <Card><CardHeader><Skeleton className="h-5 w-28" /></CardHeader><CardContent><Skeleton className="h-8 w-12" /></CardContent></Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8">
        <Card><CardHeader><Skeleton className="h-6 w-48 mb-2" /><Skeleton className="h-4 w-64" /></CardHeader><CardContent><Skeleton className="h-40 w-full" /></CardContent></Card>
        <Card><CardHeader><Skeleton className="h-6 w-56 mb-2" /><Skeleton className="h-4 w-72" /></CardHeader><CardContent><Skeleton className="h-40 w-full" /></CardContent></Card>
      </div>
    </div>
  )
}


export default function Dashboard() {
  const { user } = useUser();
  const { activeBeoordelaar } = useActiveUser();
  
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  if (!isClient) {
    return <LoggedOutDashboard />;
  }
  
  const showDashboard = user && activeBeoordelaar;

  return showDashboard ? <LoggedInDashboard /> : <LoggedOutDashboard />;
}
