import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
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
import { mockStudenten, mockBeoordelingen } from '@/lib/data';

export default function StudentenPage() {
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
            Een lijst van alle studenten in het systeem.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Naam</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead>Voortgang</TableHead>
                <TableHead>
                  <span className="sr-only">Acties</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockStudenten.map((student) => {
                const studentBeoordelingen = mockBeoordelingen.filter(
                  (b) => b.studentId === student.id
                );
                const progress =
                  studentBeoordelingen.length > 0
                    ? (studentBeoordelingen.filter((b) => b.eindcijfer >= 5.5)
                        .length /
                        studentBeoordelingen.length) *
                      100
                    : 0;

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
                        <Progress value={progress} className="h-2 w-24" />
                        <span className="text-xs text-muted-foreground">{Math.round(progress)}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                       <Button asChild variant="outline" size="sm">
                          <Link href={`/beoordelen?studentId=${student.id}`}>Beoordeel</Link>
                        </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
