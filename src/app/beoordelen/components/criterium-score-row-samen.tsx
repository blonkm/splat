
'use client';

import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Info, MessageSquare } from 'lucide-react';
import type { Criterium, Beoordeling } from '@/lib/types';

type CriteriumScoreRowSamenProps = {
    criterium: Criterium;
    index: number;
    scoreData?: { score?: number; opmerking?: string };
    onScoreChange: (criteriumId: string, score: number) => void;
    onOpmerkingChange: (criteriumId: string, opmerking: string) => void;
    isFinalized: boolean;
    beoordeling1: Beoordeling;
    beoordeling2: Beoordeling;
};

export function CriteriumScoreRowSamen({
    criterium,
    index,
    scoreData,
    onScoreChange,
    onOpmerkingChange,
    isFinalized,
    beoordeling1,
    beoordeling2
}: CriteriumScoreRowSamenProps) {
    const handleRadioChange = (value: string) => {
        const scoreValue = parseInt(value, 10);
        if (isNaN(scoreValue) || scoreValue < 0 || scoreValue > 3) return;
        onScoreChange(criterium.id, scoreValue);
    };

    return (
        <div className="space-y-4">
            <div className="font-medium flex items-center justify-between">
                <span className="flex items-center gap-1.5">{index + 1}. {criterium.omschrijving}
                    {criterium.uitleg && (
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button type="button"><Info className="h-4 w-4 text-muted-foreground" /></button>
                            </TooltipTrigger>
                            <TooltipContent side="top" align="start" className="max-w-sm">
                                {criterium.uitleg}
                            </TooltipContent>
                        </Tooltip>
                    )}
                </span>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                            <MessageSquare className="h-4 w-4" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80">
                        <div className="grid gap-4">
                            <div className="space-y-2">
                                <h4 className="font-medium leading-none">Opmerking Definitieve Beoordeling</h4>
                                <p className="text-sm text-muted-foreground">
                                    Voeg een opmerking toe voor "{criterium.omschrijving}".
                                </p>
                            </div>
                            <Textarea
                                value={scoreData?.opmerking || ''}
                                onChange={(e) => onOpmerkingChange(criterium.id, e.target.value)}
                                disabled={isFinalized}
                                placeholder="Type uw opmerking hier."
                            />
                        </div>
                    </PopoverContent>
                </Popover>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="flex flex-col space-y-2 p-3 bg-secondary/50 rounded-md">
                    <Label className="text-muted-foreground">Beoordelaar 1</Label>
                    <p className="font-bold text-xl">{beoordeling1.scores[criterium.id]?.score}</p>
                    {beoordeling1.scores[criterium.id]?.opmerking && (
                        <p className="text-sm italic text-muted-foreground">"{beoordeling1.scores[criterium.id].opmerking}"</p>
                    )}
                </div>
                <div className="flex flex-col space-y-2 p-3 bg-secondary/50 rounded-md">
                    <Label className="text-muted-foreground">Beoordelaar 2</Label>
                    <p className="font-bold text-xl">{beoordeling2.scores[criterium.id]?.score}</p>
                    {beoordeling2.scores[criterium.id]?.opmerking && (
                        <p className="text-sm italic text-muted-foreground">"{beoordeling2.scores[criterium.id].opmerking}"</p>
                    )}
                </div>
                <div className="flex flex-col justify-center">
                    <Label>Definitieve Score</Label>
                    <RadioGroup
                        value={scoreData?.score?.toString()}
                        onValueChange={handleRadioChange}
                        className="flex pt-2 space-x-2 md:space-x-0 md:justify-between"
                        disabled={isFinalized}
                    >
                        {[0, 1, 2, 3].map((val) => (
                            <div key={val} className="flex items-center space-x-2">
                                <RadioGroupItem value={val.toString()} id={`def-${criterium.id}-${val}`} />
                                <Label htmlFor={`def-${criterium.id}-${val}`}>{val}</Label>
                            </div>
                        ))}
                    </RadioGroup>
                </div>
            </div>
        </div>
    );
}
