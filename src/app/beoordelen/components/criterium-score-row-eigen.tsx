
'use client';

import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Info, MessageSquare } from 'lucide-react';
import type { Criterium } from '@/lib/types';

type CriteriumScoreRowEigenProps = {
    criterium: Criterium;
    index: number;
    scoreData?: { score?: number; opmerking?: string };
    onScoreChange: (criteriumId: string, score: number) => void;
    onOpmerkingChange: (criteriumId: string, opmerking: string) => void;
    isFinalized: boolean;
};

export function CriteriumScoreRowEigen({
    criterium,
    index,
    scoreData,
    onScoreChange,
    onOpmerkingChange,
    isFinalized,
}: CriteriumScoreRowEigenProps) {
    const handleRadioChange = (value: string) => {
        const scoreValue = parseInt(value, 10);
        if (isNaN(scoreValue) || scoreValue < 0 || scoreValue > 3) return;
        onScoreChange(criterium.id, scoreValue);
    };

    return (
        <div className="grid gap-4 items-center">
            <div className="grid gap-4 md:grid-cols-3 items-center">
                <div className="md:col-span-2 flex items-center gap-2">
                    <span className="font-medium flex items-center gap-1.5">{index + 1}. {criterium.omschrijving}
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
                                    <h4 className="font-medium leading-none">Opmerking Criterium</h4>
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
                <RadioGroup
                    value={scoreData?.score?.toString()}
                    onValueChange={handleRadioChange}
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
        </div>
    );
}
