'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockStudenten, mockKerntaken } from '@/lib/data';
import type { Student, Werkproces, Criterium } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

type Scores = { [criteriumId: string]: number };

export default function BeoordelingForm({ studentIdParam, werkprocesIdParam }: { studentIdParam?: string, werkprocesIdParam?: string }) {
  const [selectedStudentId, setSelectedStudentId] = useState<string | undefined>(studentIdParam);
  const [selectedWerkprocesId, setSelectedWerkprocesId] = useState<string | undefined>(werkprocesIdParam);
  const [scores, setScores] = useState<Scores>({});
  
  useEffect(() => {
    setSelectedStudentId(studentIdParam);
  }, [studentIdParam]);
  
  useEffect(() => {
    setSelectedWerkprocesId(werkprocesIdParam);
  }, [werkprocesIdParam]);

  const allWerkprocessen = useMemo(
    () => mockKerntaken.flatMap((kt) => kt.werkprocessen.map(wp => ({...wp, kerntaakNaam: kt.naam}))),
    []
  );

  const selectedStudent: Student | undefined = useMemo(
    () => mockStudenten.find((s) => s.id === selectedStudentId),
    [selectedStudentId]
  );

  const selectedWerkproces: (Werkproces & { kerntaakNaam: string }) | undefined = useMemo(
    () => allWerkprocessen.find((wp) => wp.id === selectedWerkprocesId),
    [selectedWerkprocesId]
  );
  
  useEffect(() => {
    // Reset scores when werkproces changes
    setScores({});
  }, [selectedWerkprocesId]);

  const handleScoreChange = (criteriumId: string, value: string) => {
    setScores((prevScores) => ({
      ...prevScores,
      [criteriumId]: parseInt(value, 10),
    }));
  };

  const { totaalScore, maxScore, eindcijfer } = useMemo(() => {
    if (!selectedWerkproces) {
      return { totaalScore: 0, maxScore: 0, eindcijfer: 0 };
    }
    const criteria = selectedWerkproces.criteria;
    const maxScore = criteria.length * 3;
    const totaalScore = Object.values(scores).reduce((sum, val) => sum + val, 0);
    const calculatedGrade =
      maxScore > 0 ? (totaalScore / maxScore) * 9 + 1 : 1;
    const eindcijfer = Math.min(10, Math.max(1, calculatedGrade));
    return { totaalScore, maxScore, eindcijfer };
  }, [scores, selectedWerkproces]);

  const canSubmit = selectedStudent && selectedWerkproces && Object.keys(scores).length === selectedWerkproces.criteria.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Nieuwe Beoordeling</h1>
        <p className="text-muted-foreground">
          Selecteer een student en werkproces om een beoordeling te starten.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="student-select">Student</Label>
          <Select value={selectedStudentId} onValueChange={setSelectedStudentId}>
            <SelectTrigger id="student-select">
              <SelectValue placeholder="Selecteer een student..." />
            </SelectTrigger>
            <SelectContent>
              {mockStudenten.map((student) => (
                <SelectItem key={student.id} value={student.id}>
                  {student.naam}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="werkproces-select">Werkproces</Label>
          <Select value={selectedWerkprocesId} onValueChange={setSelectedWerkprocesId}>
            <SelectTrigger id="werkproces-select">
              <SelectValue placeholder="Selecteer een werkproces..." />
            </SelectTrigger>
            <SelectContent>
              {allWerkprocessen.map((wp) => (
                <SelectItem key={wp.id} value={wp.id}>
                  {wp.naam}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {selectedWerkproces && selectedStudent ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">{selectedWerkproces.naam}</CardTitle>
                <CardDescription>{selectedWerkproces.kerntaakNaam}</CardDescription>
              </CardHeader>
            </Card>
            {selectedWerkproces.criteria.map((criterium: Criterium, index: number) => (
              <Card key={criterium.id}>
                <CardContent className="pt-6">
                  <div className="grid gap-4 md:grid-cols-3 items-center">
                    <div className="md:col-span-2">
                        <p className="font-medium">{index + 1}. {criterium.omschrijving}</p>
                    </div>
                    <RadioGroup
                      value={scores[criterium.id]?.toString()}
                      onValueChange={(value) => handleScoreChange(criterium.id, value)}
                      className="flex space-x-2 md:space-x-0 md:justify-between"
                    >
                      {[0, 1, 2, 3].map((val) => (
                        <div key={val} className="flex items-center space-x-2">
                          <RadioGroupItem value={val.toString()} id={`${criterium.id}-${val}`} />
                          <Label htmlFor={`${criterium.id}-${val}`}>{val}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="sticky top-20">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Resultaat</CardTitle>
                <CardDescription>Voor {selectedStudent.naam}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Totaalscore</span>
                  <span className="font-bold text-lg">{totaalScore} / {maxScore}</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Eindcijfer</span>
                  <span className="font-bold text-3xl text-primary">{eindcijfer.toFixed(1)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" disabled={!canSubmit}>
                  Beoordeling Opslaan
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      ) : (
        <Card className="flex items-center justify-center h-64">
          <CardContent className="text-center text-muted-foreground p-6">
              <p>Selecteer een student en een werkproces om te beginnen.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
