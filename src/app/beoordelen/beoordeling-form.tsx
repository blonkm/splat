'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { mockStudenten, mockKerntaken, mockBeoordelingen, mockBeoordelaars } from '@/lib/data';
import type { Student, Werkproces, Criterium, Beoordeling } from '@/lib/types';
import { FileWarning, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';


type Scores = { [criteriumId: string]: number };

export default function BeoordelingForm({ studentIdParam, werkprocesIdParam }: { studentIdParam?: string, werkprocesIdParam?: string }) {
  const router = useRouter();
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedStudentId, setSelectedStudentId] = useState<string | undefined>(studentIdParam);
  const [selectedWerkprocesId, setSelectedWerkprocesId] = useState<string | undefined>(werkprocesIdParam);
  const [scores, setScores] = useState<Scores>({});
  
  const existingBeoordeling = useMemo(() => {
    if (!selectedStudentId || !selectedWerkprocesId) return undefined;
    // Find the definitive or entered assessment for this combo
    return mockBeoordelingen.find(
      b => b.studentId === selectedStudentId && 
           b.werkprocesId === selectedWerkprocesId && 
           (b.status === 'definitief' || b.status === 'ingevoerd')
    );
  }, [selectedStudentId, selectedWerkprocesId]);

  useEffect(() => {
    setSelectedStudentId(studentIdParam);
  }, [studentIdParam]);
  
  useEffect(() => {
    setSelectedWerkprocesId(werkprocesIdParam);
    if(existingBeoordeling) {
      setScores(existingBeoordeling.scores);
    } else {
      setScores({});
    }
  }, [werkprocesIdParam, existingBeoordeling]);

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
    if (!existingBeoordeling) {
      setScores({});
    }
  }, [selectedWerkprocesId, existingBeoordeling]);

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

  const canSubmit = selectedStudent && selectedWerkproces && Object.keys(scores).length === selectedWerkproces.criteria.length && user;

  const handleSave = (status: 'concept' | 'definitief') => {
    if (!canSubmit || !user) return;
    
    let beoordelaarIds = [user.id];
    
    // For a final assessment, we simulate adding a second assessor.
    if (status === 'definitief') {
        const otherAssessors = mockBeoordelaars.filter(b => b.id !== user.id);
        if (otherAssessors.length > 0) {
            const secondAssessor = otherAssessors[Math.floor(Math.random() * otherAssessors.length)];
            beoordelaarIds.push(secondAssessor.id);
        }
    }


    const newBeoordeling: Beoordeling = {
        id: existingBeoordeling?.id || `B-${Date.now()}`,
        studentId: selectedStudentId!,
        werkprocesId: selectedWerkprocesId!,
        beoordelaarIds,
        scores,
        totaalScore,
        maxScore,
        eindcijfer,
        datum: new Date().toISOString(),
        status,
    };
    
    const index = mockBeoordelingen.findIndex(b => b.id === newBeoordeling.id);
    if(index > -1) {
        mockBeoordelingen[index] = newBeoordeling;
    } else {
        mockBeoordelingen.unshift(newBeoordeling);
    }
    
    toast({
        title: "Beoordeling Opgeslagen",
        description: `De beoordeling voor ${selectedStudent?.naam} is opgeslagen als ${status}.`,
    });

    router.push(`/studenten/${selectedStudentId}`);
  };
  
  const handleMarkAsEntered = () => {
    if (!existingBeoordeling || user?.rol !== 'examenfunctionaris') return;
    
    const updatedBeoordeling: Beoordeling = {
      ...existingBeoordeling,
      status: 'ingevoerd'
    };
    
    const index = mockBeoordelingen.findIndex(b => b.id === updatedBeoordeling.id);
    if (index > -1) {
      mockBeoordelingen[index] = updatedBeoordeling;
      toast({
        title: "Beoordeling Ingelogd",
        description: `De beoordeling is gemarkeerd als ingevoerd in het SPL-systeem.`,
      });
      router.push(`/studenten/${selectedStudentId}`);
    }
  }

  if (!user) {
     return (
       <Card className="flex items-center justify-center h-96">
        <CardContent className="text-center text-muted-foreground p-6">
            <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-4">Log in om een beoordeling te starten.</p>
        </CardContent>
      </Card>
    )
  }
  
  const isFinalized = existingBeoordeling?.status === 'definitief' || existingBeoordeling?.status === 'ingevoerd';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
            {existingBeoordeling ? 'Beoordeling Bewerken/Invoeren' : 'Nieuwe Beoordeling'}
        </h1>
        <p className="text-muted-foreground">
          Selecteer een student en werkproces om een beoordeling te starten of te bewerken.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="student-select">Student</Label>
          <Select value={selectedStudentId} onValueChange={setSelectedStudentId} disabled={isFinalized}>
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
          <Select value={selectedWerkprocesId} onValueChange={setSelectedWerkprocesId} disabled={isFinalized}>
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
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="font-headline">{selectedWerkproces.naam}</CardTitle>
                        <CardDescription>{selectedWerkproces.kerntaakNaam}</CardDescription>
                    </div>
                    {existingBeoordeling && (
                         <Badge variant={existingBeoordeling.status === 'definitief' ? 'default' : existingBeoordeling.status === 'ingevoerd' ? 'success' : 'secondary'}>
                            {existingBeoordeling.status}
                        </Badge>
                    )}
                </div>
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
                      disabled={isFinalized}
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
              <CardFooter className="flex flex-col gap-2">
                 <Button className="w-full" disabled={!canSubmit || isFinalized} onClick={() => handleSave('concept')}>
                  Opslaan als Concept
                </Button>
                <Button className="w-full" disabled={!canSubmit || isFinalized} onClick={() => handleSave('definitief')}>
                    Opslaan als Definitief
                </Button>
                
                {user.rol === 'examenfunctionaris' && existingBeoordeling?.status === 'definitief' && (
                    <Button className="w-full" onClick={handleMarkAsEntered}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Markeer als Ingevoerd
                    </Button>
                )}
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
