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
import { Users, ClipboardList, GraduationCap, FileWarning } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useMemo } from 'react';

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
  const { user } = useAuth();
  
  const filteredBeoordelingen = useMemo(() => {
    if (!user) return [];
    if (user.rol === 'examenfunctionaris') {
      return mockBeoordelingen;
    }
    return mockBeoordelingen.filter(b => b.beoordelaarIds.includes(user.id));
  }, [user]);

  const averageGrade = (
    filteredBeoordelingen.reduce((acc, b) => acc + b.eindcijfer, 0) /
    (filteredBeoordelingen.length || 1)
  ).toFixed(1);

  const getWerkprocesDisplayName = (werkproces: Werkproces, kerntaak: Kerntaak) => {
    const werkprocesNummer = werkproces.id.split('-').pop();
    const kerntaakNummer = kerntaak.id.replace('K', '').replace('P2-', '');
    return `${werkprocesNummer} ${werkproces.naam} (${kerntaak.naam.replace('Kerntaak ', '')})`;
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
            <CardTitle className="text-sm font-medium">Kerntaken</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
              {mockKerntaken.length}
            </div>
            <p className="text-xs text-muted-foreground">
              {
                mockKerntaken.flatMap((kt) => kt.werkprocessen).length
              }{' '}
              werkprocessen
            </p>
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
                    const { werkproces, kerntaak } = findWerkprocesAndKerntaak(beoordeling.werkprocesId);
                    
                    return (
                      <TableRow key={beoordeling.id}>
                        <TableCell className="font-medium">
                          {student?.naam}
                        </TableCell>
                        <TableCell>
                          {werkproces && kerntaak ? getWerkprocesDisplayName(werkproces, kerntaak) : 'Onbekend'}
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
    <Card className="flex items-center justify-center h-96">
      <CardContent className="text-center text-muted-foreground p-6">
          <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
          <h2 className="mt-4 text-xl font-semibold">Welkom bij SPLAT</h2>
          <p className="mt-2">Selecteer een gebruiker rechtsboven om in te loggen en te beginnen.</p>
      </CardContent>
    </Card>
  )
}


export default function Dashboard() {
  const { user } = useAuth();
  
  return user ? <LoggedInDashboard /> : <LoggedOutDashboard />;
}
