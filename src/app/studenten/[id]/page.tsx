import Link from 'next/link';
import { notFound } from 'next/navigation';
import { User, Mail, PlusCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockStudenten, mockKerntaken, mockBeoordelingen } from '@/lib/data';

type StudentProfilePageProps = {
  params: {
    id: string;
  };
};

const getGradeColor = (grade: number) => {
  if (grade < 5.5) return 'destructive';
  if (grade < 7) return 'secondary';
  return 'default';
};

export default function StudentProfilePage({ params }: StudentProfilePageProps) {
  const student = mockStudenten.find((s) => s.id === params.id);

  if (!student) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline">{student.naam}</h1>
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
         <Button asChild>
          <Link href={`/beoordelen?studentId=${student.id}`}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Nieuwe Beoordeling
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Voortgangsoverzicht</CardTitle>
          <CardDescription>
            Overzicht van alle behaalde resultaten per kerntaak en werkproces.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" defaultValue={mockKerntaken.map(kt => kt.id)} className="w-full">
            {mockKerntaken.map((kerntaak) => (
              <AccordionItem value={kerntaak.id} key={kerntaak.id}>
                <AccordionTrigger className="font-semibold text-base font-headline hover:no-underline">
                  {kerntaak.naam}
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-4 pt-2">
                    {kerntaak.werkprocessen.map((werkproces) => {
                      const beoordeling = mockBeoordelingen.find(
                        (b) =>
                          b.studentId === student.id &&
                          b.werkprocesId === werkproces.id
                      );

                      return (
                        <li
                          key={werkproces.id}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 rounded-md border bg-secondary/30"
                        >
                          <div>
                            <p className="font-medium">{werkproces.naam}</p>
                            <p className="text-xs text-muted-foreground">
                              {werkproces.criteria.length} criteria
                            </p>
                          </div>
                          <div className="flex items-center gap-4 mt-2 sm:mt-0">
                            {beoordeling ? (
                              <Badge variant={getGradeColor(beoordeling.eindcijfer)} className="w-16 justify-center py-1 text-sm">
                                {beoordeling.eindcijfer.toFixed(1)}
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="w-16 justify-center py-1 text-sm">N.v.t.</Badge>
                            )}
                             <Button asChild variant="outline" size="sm">
                              <Link href={`/beoordelen?studentId=${student.id}&werkprocesId=${werkproces.id}`}>
                                {beoordeling ? 'Herbeoordelen' : 'Start Beoordeling'}
                              </Link>
                            </Button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
