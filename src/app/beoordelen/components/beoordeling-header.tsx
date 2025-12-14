
'use client';

import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup, SelectLabel, SelectSeparator } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon } from 'lucide-react';
import type { Student, Kerntaak, Beoordeling, ExamenType } from '@/lib/types';
import type { WerkprocesWithKerntaakId } from '../beoordeling-form';
import { mockBeoordelaars } from '@/lib/data';


type BeoordelingHeaderProps = {
    studenten: Student[] | null;
    kerntaken: Omit<Kerntaak, 'werkprocessen'>[] | null;
    allWerkprocessen: WerkprocesWithKerntaakId[];
    individueleBeoordelingen: Beoordeling[];
    selectedStudentId?: string;
    selectedWerkprocesId?: string;
    selectedExamenType?: ExamenType;
    selectedBeoordelingId?: string;
    afnameDatum?: Date;
    setAfnameDatum: (date?: Date) => void;
    handleSelectionChange: (key: 'studentId' | 'werkprocesId' | 'examenType' | 'beoordelingId', value: string) => void;
    isFinalized: boolean;
    isLoading: {
        isStudentenLoading: boolean;
        isKerntakenLoading: boolean;
        isLoadingWerkprocessen: boolean;
    };
    isExamenfunctionaris: boolean;
    mode: 'eigen' | 'samen';
};

const getWerkprocesDisplayName = (wp: WerkprocesWithKerntaakId) => {
    return `${wp.id} ${wp.naam}`;
}

export function BeoordelingHeader({
    studenten,
    kerntaken,
    allWerkprocessen,
    individueleBeoordelingen,
    selectedStudentId,
    selectedWerkprocesId,
    selectedExamenType,
    selectedBeoordelingId,
    afnameDatum,
    setAfnameDatum,
    handleSelectionChange,
    isFinalized,
    isLoading,
    isExamenfunctionaris,
    mode
}: BeoordelingHeaderProps) {

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
                <Label htmlFor="student-select">Student</Label>
                <Select value={selectedStudentId} onValueChange={(v) => handleSelectionChange('studentId', v)} disabled={isFinalized || isLoading.isStudentenLoading}>
                    <SelectTrigger id="student-select"><SelectValue placeholder="Selecteer een student..." /></SelectTrigger>
                    <SelectContent>
                        {studenten?.map((student) => (
                            <SelectItem key={student.id} value={student.id}>{student.voornaam} {student.achternaam}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="lg:col-span-1">
                <Label htmlFor="werkproces-select">Werkproces</Label>
                <Select value={selectedWerkprocesId} onValueChange={(v) => handleSelectionChange('werkprocesId', v)} disabled={!selectedStudentId || isFinalized || isLoading.isKerntakenLoading || isLoading.isLoadingWerkprocessen}>
                    <SelectTrigger id="werkproces-select"><SelectValue placeholder="Selecteer een werkproces..." /></SelectTrigger>
                    <SelectContent>
                        {kerntaken?.map((kerntaak, index) => (
                            <SelectGroup key={kerntaak.id}>
                                <SelectLabel>{kerntaak.naam}</SelectLabel>
                                {allWerkprocessen.filter(wp => wp.kerntaakId === kerntaak.id).map((wp) => (
                                    <SelectItem key={wp.id} value={wp.id}>{getWerkprocesDisplayName(wp)}</SelectItem>
                                ))}
                                {index < (kerntaken?.length || 0) - 1 && <SelectSeparator />}
                            </SelectGroup>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="lg:col-span-1">
                <Label htmlFor="examentype-select">Examen Type</Label>
                <Select value={selectedExamenType} onValueChange={(v) => handleSelectionChange('examenType', v)} disabled={!selectedWerkprocesId || isFinalized}>
                    <SelectTrigger id="examentype-select"><SelectValue placeholder="Selecteer een type..." /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="proefexamen">Proefexamen</SelectItem>
                        <SelectItem value="examen">Examen</SelectItem>
                        <SelectItem value="herkansing">Herkansing</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="lg:col-span-1">
                <Label htmlFor="datum-afname">Datum Afname</Label>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn("w-full justify-start text-left font-normal", !afnameDatum && "text-muted-foreground")}
                            disabled={isFinalized}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {afnameDatum ? format(afnameDatum, "PPP") : <span>Kies een datum</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar
                            mode="single"
                            selected={afnameDatum}
                            onSelect={setAfnameDatum}
                            disabled={isFinalized}
                        />
                    </PopoverContent>
                </Popover>
            </div>

            {isExamenfunctionaris && mode === 'eigen' && individueleBeoordelingen.length > 0 && (
                <div className="lg:col-span-4">
                    <Label htmlFor="beoordeling-select">Beoordeling Bewerken (EF)</Label>
                    <Select value={selectedBeoordelingId || 'eigen'} onValueChange={(v) => handleSelectionChange('beoordelingId', v)}>
                        <SelectTrigger id="beoordeling-select" className="border-amber-500 bg-amber-50">
                            <SelectValue placeholder="Selecteer een specifieke beoordeling om te bewerken..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="eigen">Mijn eigen beoordeling</SelectItem>
                            {individueleBeoordelingen.map(b => {
                                const beoordelaar = mockBeoordelaars.find(be => be.id === b.beoordelaarIds[0]);
                                return (
                                    <SelectItem key={b.id} value={b.id}>
                                        Beoordeling van {beoordelaar?.naam || 'Onbekend'} ({format(new Date(b.datum), 'dd-MM-yyyy')})
                                    </SelectItem>
                                )
                            })}
                        </SelectContent>
                    </Select>
                </div>
            )}
        </div>
    );
}

    