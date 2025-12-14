
'use client';

import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ClipboardPaste } from 'lucide-react';
import type { Criterium, Student, Beoordeling, ExamenType } from '@/lib/types';
import type { WerkprocesWithKerntaakId } from '../beoordeling-form';
import { useToast } from '@/hooks/use-toast';
import { CriteriumScoreRowEigen } from './criterium-score-row-eigen';
import { CriteriumScoreRowSamen } from './criterium-score-row-samen';
import { Badge } from '@/components/ui/badge';

type CriteriumScore = { score?: number; opmerking?: string; };
type Scores = { [criteriumId: string]: CriteriumScore };

type BeoordelingScoresProps = {
    mode: 'eigen' | 'samen';
    canDoJointAssessment: boolean;
    isFinalized: boolean;
    werkprocesCriteria: Criterium[] | null;
    scores: Scores;
    setScores: (scores: Scores) => void;
    handleScoreChange: (criteriumId: string, score: number) => void;
    handleCriteriumOpmerkingChange: (criteriumId: string, opmerking: string) => void;
    individueleBeoordelingen: Beoordeling[];
    selectedWerkproces: WerkprocesWithKerntaakId;
    selectedStudent: Student;
    selectedExamenType: ExamenType;
    existingBeoordeling?: Beoordeling;
}

const getWerkprocesDisplayName = (wp: WerkprocesWithKerntaakId) => {
    return `${wp.id} ${wp.naam}`;
}

export function BeoordelingScores({
    mode,
    canDoJointAssessment,
    isFinalized,
    werkprocesCriteria,
    scores,
    setScores,
    handleScoreChange,
    handleCriteriumOpmerkingChange,
    individueleBeoordelingen,
    selectedWerkproces,
    selectedStudent,
    selectedExamenType,
    existingBeoordeling
}: BeoordelingScoresProps) {
    const { toast } = useToast();

    const handlePasteScores = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
        e.preventDefault();
        if (!werkprocesCriteria) return;

        const pastedText = e.clipboardData.getData('text');
        const pastedScores = pastedText.split(/[\s,;\t\n]+/).filter(s => s !== '').map(s => parseInt(s, 10));

        const newScores: Scores = { ...scores };
        let scoresApplied = 0;

        werkprocesCriteria.forEach((criterium, index) => {
            if (index < pastedScores.length) {
                const score = pastedScores[index];
                if (!isNaN(score) && score >= 0 && score <= 3) {
                    newScores[criterium.id] = { ...newScores[criterium.id], score: score };
                    scoresApplied++;
                }
            }
        });

        setScores(newScores);
        toast({
            title: "Scores geplakt",
            description: `${scoresApplied} scores zijn succesvol ingevuld.`,
        })
    };

    const [b1, b2] = individueleBeoordelingen;


    return (
        <>
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="font-headline">{getWerkprocesDisplayName(selectedWerkproces)}</CardTitle>
                            <CardDescription>{selectedStudent.voornaam} {selectedStudent.achternaam} - <span className="capitalize">{selectedExamenType}</span></CardDescription>
                        </div>
                        {existingBeoordeling && (
                            <Badge variant={existingBeoordeling.status === 'definitief' ? 'default' : existingBeoordeling.status === 'ingevoerd' ? 'success' : 'secondary'}>
                                {existingBeoordeling.status}
                            </Badge>
                        )}
                    </div>
                </CardHeader>
            </Card>

            {(mode === 'eigen' || (mode === 'samen' && canDoJointAssessment)) && !isFinalized && (
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="paste-scores" className="border-b-0">
                        <Card>
                            <AccordionTrigger className="px-6 border-b hover:no-underline">
                                <div className="flex items-center gap-2">
                                    <ClipboardPaste className="h-4 w-4 text-muted-foreground" />
                                    <Label htmlFor="paste-scores" className="text-base font-headline">Scores Plakken</Label>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                <CardHeader className="pb-2 pt-4">
                                    <CardDescription>
                                        Kopieer een reeks scores (gescheiden door spaties, tabs of nieuwe regels) en plak ze hieronder om het formulier snel in te vullen.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Textarea
                                        id="paste-scores"
                                        onPaste={handlePasteScores}
                                        placeholder="Plak scores hier..."
                                        className="h-12"
                                    />
                                </CardContent>
                            </AccordionContent>
                        </Card>
                    </AccordionItem>
                </Accordion>
            )}

            {mode === 'samen' && canDoJointAssessment && (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg font-headline">Scores van Beoordelaars</CardTitle>
                    </CardHeader>
                </Card>
            )}

            {werkprocesCriteria?.map((criterium, index) => (
                <Card key={criterium.id}>
                    <CardContent className="pt-6">
                        {mode === 'eigen' && (
                            <CriteriumScoreRowEigen
                                criterium={criterium}
                                index={index}
                                scoreData={scores[criterium.id]}
                                onScoreChange={handleScoreChange}
                                onOpmerkingChange={handleCriteriumOpmerkingChange}
                                isFinalized={isFinalized}
                            />
                        )}

                        {mode === 'samen' && canDoJointAssessment && b1 && b2 && (
                             <CriteriumScoreRowSamen
                                criterium={criterium}
                                index={index}
                                scoreData={scores[criterium.id]}
                                onScoreChange={handleScoreChange}
                                onOpmerkingChange={handleCriteriumOpmerkingChange}
                                isFinalized={isFinalized}
                                beoordeling1={b1}
                                beoordeling2={b2}
                            />
                        )}
                    </CardContent>
                </Card>
            ))}
        </>
    );
}

    