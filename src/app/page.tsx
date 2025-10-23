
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
import { mockStudenten, mockKerntaken, mockBeoordelingen } from '@/lib/data';
import type { Kerntaak, Beoordeling, Werkproces } from '@/lib/types';
import { Users, ClipboardCheck, GraduationCap, FileWarning, CheckCircle, Edit, LogIn } from 'lucide-react';
import { useUser } from '@/firebase';
import { useMemo } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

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

const chartData = mockKerntaken.map((kerntaak: Kerntaak) => ({
  name: kerntaak.naam,
  'Voldoendes': Math.floor(Math.random() * 15) + 5,
  'Onvoldoendes': Math.floor(Math.random() * 5),
}));

function LoggedInDashboard() {
  const { user } = useUser();
  
  const filteredBeoordelingen = useMemo(() => {
    if (!user) return [];
    // TODO: This should be adapted for real roles. For now, we simulate examenfunctionaris if user is not anonymous
    if (!user.isAnonymous) {
      return mockBeoordelingen;
    }
    // This logic needs a way to map anonymous user to a 'beoordelaar'
    return mockBeoordelingen.filter(b => b.beoordelaarIds.includes(user.uid));
  }, [user]);

  const { conceptCount, definitiefCount, ingevoerdCount } = useMemo(() => {
    const allAssessments = mockBeoordelingen;
    return {
      conceptCount: allAssessments.filter(b => b.status === 'concept').length,
      definitiefCount: allAssessments.filter(b => b.status === 'definitief').length,
      ingevoerdCount: allAssessments.filter(b => b.status === 'ingevoerd').length,
    }
  }, []);


  const averageGrade = (
    filteredBeoordelingen.reduce((acc, b) => acc + b.eindcijfer, 0) /
    (filteredBeoordelingen.length || 1)
  ).toFixed(1);

  const getWerkprocesDisplayName = (werkproces: Werkproces) => {
    return `${werkproces.id} ${werkproces.naam}`;
  }

  const findWerkprocesAndKerntaak = (werkprocesId: string) => {
    for (const kerntaak of mockKerntaken) {
        const werkproces = kerntaak.werkprocessen.find(wp => wp.id === werkprocesId);
        if (werkproces) {
            return { werkproces, kerntaak };
        }
    }
    return { werkproces: undefined, kerntaak: undefined };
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
              {mockStudenten.length}
            </div>
            <p className="text-xs text-muted-foreground">
              +2 nieuwe studenten deze maand
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Beoordelingsstatus</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             <div className="text-2xl font-bold font-headline">
              {definitiefCount + ingevoerdCount} / {mockBeoordelingen.length}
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
                  .slice(0, 5)
                  .map((beoordeling) => {
                    const student = mockStudenten.find(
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
                           <Badge variant={getStatusVariant(beoordeling.status)}>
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
    <Card className="flex items-center justify-center h-full">
      <CardContent className="text-center text-muted-foreground p-6 flex flex-col items-center justify-center gap-4">
          <Image 
            src="https://picsum.photos/256/256" 
            alt="SPLAT Logo" 
            width={128} 
            height={128} 
            data-ai-hint="logo"
            className="h-32 w-32" />
          <h2 className="mt-4 text-xl font-semibold">Welkom bij SPLAT</h2>
          <p className="mt-2">Log in om te beginnen.</p>
      </CardContent>
    </Card>
  )
}


export default function Dashboard() {
  const { user } = useUser();
  
  return user ? <LoggedInDashboard /> : <LoggedOutDashboard />;
}
