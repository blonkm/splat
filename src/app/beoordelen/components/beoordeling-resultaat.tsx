
'use client';

import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { Student, Beoordeling } from '@/lib/types';
import { Pencil, CheckCircle } from 'lucide-react';

type BeoordelingResultaatProps = {
    student: Student;
    totaalScore: number;
    maxScore: number;
    eindcijfer: number;
    canSubmit: boolean;
    canDoJointAssessment: boolean;
    isFinalized: boolean;
    handleSave: () => void;
    handleMarkAsEntered: () => void;
    mode: 'eigen' | 'samen';
    isExamenfunctionaris: boolean;
    gezamenlijkeBeoordeling?: Beoordeling;
}

export function BeoordelingResultaat({
    student,
    totaalScore,
    maxScore,
    eindcijfer,
    canSubmit,
    canDoJointAssessment,
    isFinalized,
    handleSave,
    handleMarkAsEntered,
    mode,
    isExamenfunctionaris,
    gezamenlijkeBeoordeling
}: BeoordelingResultaatProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Resultaat</CardTitle>
                <CardDescription>Voor {student.voornaam} {student.achternaam}</CardDescription>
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
                <Button className="w-full" disabled={!canSubmit || (mode === 'samen' && !canDoJointAssessment) || isFinalized} onClick={handleSave}>
                    <Pencil className="mr-2 h-4 w-4" />
                    {mode === 'eigen' ? 'Concept Opslaan' : 'Definitief Opslaan'}
                </Button>

                {isExamenfunctionaris && gezamenlijkeBeoordeling?.status === 'definitief' && (
                    <Button className="w-full" onClick={handleMarkAsEntered}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Markeer als Ingevoerd
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}

    