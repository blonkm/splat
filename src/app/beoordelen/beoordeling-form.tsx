
'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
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
  SelectGroup,
  SelectLabel,
  SelectSeparator,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';
import { mockStudenten, mockKerntaken, mockBeoordelingen, mockBeoordelaars } from '@/lib/data';
import type { Student, Werkproces, Criterium, Beoordeling, ExamenType, CriteriumScore, Beoordelaar } from '@/lib/types';
import { FileWarning, CheckCircle, Users, User, AlertTriangle, MessageSquare, Calendar as CalendarIcon, Info, ClipboardPaste } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Calendar } from "@/components/ui/calendar"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';


type Scores = { [criteriumId: string]: CriteriumScore };
type Mode = 'eigen' | 'samen';

// This is a temporary lookup to map a firebase user to a mock 'Beoordelaar'
// In a real app, this would come from a 'users' collection in Firestore
const getBeoordelaarFromUser = (user: import('firebase/auth').User | null): Beoordelaar | undefined => {
  if (!user) return undefined;
  // This is a super naive mapping, just for the prototype
  return mockBeoordelaars.find(b => b.email.startsWith(user.isAnonymous ? 'dviolenus' : 'mvanderblonk'));
}

export default function BeoordelingForm({ modeParam, studentIdParam, werkprocesIdParam, examenTypeParam }: { modeParam: Mode, studentIdParam?: string, werkprocesIdParam?: string, examenTypeParam?: ExamenType }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { user } = useUser();
  const { toast } = useToast();

  const currentBeoordelaar = getBeoordelaarFromUser(user);
  
  const selectedStudentId = studentIdParam;
  const selectedWerkprocesId = werkprocesIdParam;
  const selectedExamenType = examenTypeParam;
  const mode = modeParam;
  
  const [scores, setScores] = useState<Scores>({});
  const [opmerking, setOpmerking] = useState('');
  const [afnameDatum, setAfnameDatum] = useState<Date>();
  
  const individueleBeoordelingen = useMemo(() => {
    if (!selectedStudentId || !selectedWerkprocesId || !selectedExamenType) return [];
    return mockBeoordelingen.filter(
      b => b.studentId === selectedStudentId && 
           b.werkprocesId === selectedWerkprocesId && 
           b.examenType === selectedExamenType &&
           b.type === 'individueel'
    );
  }, [selectedStudentId, selectedWerkprocesId, selectedExamenType]);

  const gezamenlijkeBeoordeling = useMemo(() => {
     if (!selectedStudentId || !selectedWerkprocesId || !selectedExamenType) return undefined;
    return mockBeoordelingen.find(
      b => b.studentId === selectedStudentId && 
           b.werkprocesId === selectedWerkprocesId && 
           b.examenType === selectedExamenType &&
           b.type === 'gezamenlijk'
    );
  }, [selectedStudentId, selectedWerkprocesId, selectedExamenType]);

  const canDoJointAssessment = individueleBeoordelingen.length >= 2;
  
  const existingBeoordeling = useMemo(() => {
    if (!currentBeoordelaar) return undefined;
    if (mode === 'eigen') {
        return individueleBeoordelingen.find(b => b.beoordelaarIds.includes(currentBeoordelaar.id));
    }
    return gezamenlijkeBeoordeling;
  }, [mode, individueleBeoordelingen, gezamenlijkeBeoordeling, currentBeoordelaar]);
  
  useEffect(() => {
    if (existingBeoordeling) {
      setScores(existingBeoordeling.scores);
      setOpmerking(existingBeoordeling.opmerking || '');
      setAfnameDatum(existingBeoordeling.afnameDatum ? new Date(existingBeoordeling.afnameDatum) : new Date());
    } else {
      setScores({});
      setOpmerking('');
      setAfnameDatum(new Date());
    }
  }, [mode, existingBeoordeling, selectedStudentId, selectedWerkprocesId, selectedExamenType]); // Reset scores when selection changes

  const allWerkprocessen = useMemo(
    () => mockKerntaken.flatMap((kt) => kt.werkprocessen),
    []
  );

  const selectedStudent: Student | undefined = useMemo(
    () => mockStudenten.find((s) => s.id === selectedStudentId),
    [selectedStudentId]
  );

  const selectedWerkproces: Werkproces | undefined = useMemo(
    () => allWerkprocessen.find((wp) => wp.id === selectedWerkprocesId),
    [selectedWerkprocesId]
  );
  
  const handleSelectionChange = (key: 'studentId' | 'werkprocesId' | 'examenType', value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    if (key === 'studentId') {
      params.delete('werkprocesId'); // Reset werkproces when student changes
      params.delete('examenType');
    }
    if (key === 'werkprocesId') {
        params.delete('examenType');
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  const handleScoreChange = (criteriumId: string, value: string) => {
    const scoreValue = parseInt(value, 10);
    if (isNaN(scoreValue) || scoreValue < 0 || scoreValue > 3) return;

    setScores((prevScores) => ({
      ...prevScores,
      [criteriumId]: { ...prevScores[criteriumId], score: scoreValue },
    }));
  };
  
  const handlePasteScores = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
    if (!selectedWerkproces) return;

    const pastedText = e.clipboardData.getData('text');
    const pastedScores = pastedText.split(/[\s,;\t\n]+/).filter(s => s !== '').map(s => parseInt(s, 10));

    const newScores: Scores = { ...scores };
    let scoresApplied = 0;

    selectedWerkproces.criteria.forEach((criterium, index) => {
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

  const handleCriteriumOpmerkingChange = (criteriumId: string, opmerking: string) => {
    setScores((prevScores) => ({
      ...prevScores,
      [criteriumId]: { ...prevScores[criteriumId], opmerking: opmerking },
    }));
  };

  const { totaalScore, maxScore, eindcijfer } = useMemo(() => {
    if (!selectedWerkproces) {
      return { totaalScore: 0, maxScore: 0, eindcijfer: 0 };
    }
    const criteria = selectedWerkproces.criteria;
    const maxScore = criteria.length * 3;
    const totaalScore = Object.values(scores).reduce((sum, val) => sum + (val.score || 0), 0);
    const calculatedGrade =
      maxScore > 0 ? (totaalScore / maxScore) * 9 + 1 : 1;
    const eindcijfer = Math.min(10, Math.max(1, calculatedGrade));
    return { totaalScore, maxScore, eindcijfer };
  }, [scores, selectedWerkproces]);

  const areAllCriteriaScored = useMemo(() => {
      if (!selectedWerkproces) return false;
      return selectedWerkproces.criteria.every(c => scores[c.id]?.score !== undefined && scores[c.id]?.score !== null);
  }, [scores, selectedWerkproces]);
  
  const canSubmit = selectedStudent && selectedWerkproces && selectedExamenType && selectedWerkproces.criteria.length > 0 && areAllCriteriaScored && currentBeoordelaar && afnameDatum;
  const isFinalized = gezamenlijkeBeoordeling?.status === 'definitief' || gezamenlijkeBeoordeling?.status === 'ingevoerd';

  const handleSave = () => {
    if (!canSubmit || !currentBeoordelaar) return;
    
    const beoordelaars = mode === 'eigen' ? [currentBeoordelaar.id] : individueleBeoordelingen.map(b => b.beoordelaarIds[0]);

    const newBeoordeling: Beoordeling = {
        id: existingBeoordeling?.id || `B-${Date.now()}`,
        studentId: selectedStudentId!,
        werkprocesId: selectedWerkprocesId!,
        examenType: selectedExamenType!,
        beoordelaarIds: beoordelaars,
        scores,
        totaalScore,
        maxScore,
        eindcijfer,
        datum: new Date().toISOString(),
        afnameDatum: afnameDatum.toISOString(),
        type: mode,
        status: mode === 'eigen' ? 'concept' : 'definitief',
        opmerking,
    };
    
    const index = mockBeoordelingen.findIndex(b => b.id === newBeoordeling.id);
    if(index > -1) {
        mockBeoordelingen[index] = newBeoordeling;
    } else {
        mockBeoordelingen.unshift(newBeoordeling);
    }
    
    toast({
        title: "Beoordeling Opgeslagen",
        description: `De beoordeling voor ${selectedStudent?.voornaam} ${selectedStudent?.achternaam} is opgeslagen.`,
    });

    router.push(`/studenten/${selectedStudentId}`);
  };
  
  const handleMarkAsEntered = () => {
    if (!gezamenlijkeBeoordeling || currentBeoordelaar?.rol !== 'examenfunctionaris') return;
    
    const updatedBeoordeling: Beoordeling = {
      ...gezamenlijkeBeoordeling,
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
  
  const getWerkprocesDisplayName = (wp: Werkproces) => {
    return `${wp.id} ${wp.naam}`;
  }


  if (!user) {
     return (
       <Card>
        <CardContent className="flex items-center justify-center h-96 text-center text-muted-foreground p-6">
            <div>
                <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-4">Log in om een beoordeling te starten.</p>
            </div>
        </CardContent>
      </Card>
    )
  }
  
  const [b1, b2] = individueleBeoordelingen;
  const beoordelaar1 = b1 ? mockBeoordelaars.find(b => b.id === b1.beoordelaarIds[0]) : undefined;
  const beoordelaar2 = b2 ? mockBeoordelaars.find(b => b.id === b2.beoordelaarIds[0]) : undefined;

  const pageTitle = mode === 'eigen' ? "Eigen Beoordeling" : "Gezamenlijke Beoordeling";
  const pageDescription = mode === 'eigen' 
    ? "Voer een individuele beoordeling in voor een student."
    : "Vergelijk de individuele scores en stel de definitieve beoordeling vast.";


  return (
    <TooltipProvider>
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
            <h1 className="text-lg font-semibold md:text-2xl font-headline">
                {pageTitle}
            </h1>
            <p className="text-muted-foreground">
                {pageDescription}
            </p>
        </div>
        <div className="flex gap-2">
            <Button variant={mode === 'eigen' ? 'default' : 'outline'} asChild>
                <Link href={`/beoordelen/eigen?${searchParams.toString()}`}>
                    <User className="mr-2 h-4 w-4" /> Eigen
                </Link>
            </Button>
            <Button variant={mode === 'samen' ? 'default' : 'outline'} asChild>
                <Link href={`/beoordelen/gezamenlijk?${searchParams.toString()}`}>
                    <Users className="mr-2 h-4 w-4" /> Gezamenlijk
                </Link>
            </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1">
          <Label htmlFor="student-select">Student</Label>
          <Select value={selectedStudentId} onValueChange={(v) => handleSelectionChange('studentId', v)} disabled={isFinalized}>
            <SelectTrigger id="student-select">
              <SelectValue placeholder="Selecteer een student..." />
            </SelectTrigger>
            <SelectContent>
              {mockStudenten.map((student) => (
                <SelectItem key={student.id} value={student.id}>
                  {student.voornaam} {student.achternaam}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="lg:col-span-1">
          <Label htmlFor="werkproces-select">Werkproces</Label>
          <Select value={selectedWerkprocesId} onValueChange={(v) => handleSelectionChange('werkprocesId', v)} disabled={!selectedStudentId || isFinalized}>
            <SelectTrigger id="werkproces-select">
              <SelectValue placeholder="Selecteer een werkproces..." />
            </SelectTrigger>
            <SelectContent>
                {mockKerntaken.map((kerntaak, index) => (
                  <SelectGroup key={kerntaak.id}>
                    <SelectLabel>{kerntaak.naam}</SelectLabel>
                    {kerntaak.werkprocessen.map((wp) => (
                      <SelectItem key={wp.id} value={wp.id}>
                        {getWerkprocesDisplayName(wp)}
                      </SelectItem>
                    ))}
                    {index < mockKerntaken.length - 1 && <SelectSeparator />}
                  </SelectGroup>
                ))}
            </SelectContent>
          </Select>
        </div>
        <div className="lg:col-span-1">
            <Label htmlFor="examentype-select">Examen Type</Label>
             <Select value={selectedExamenType} onValueChange={(v) => handleSelectionChange('examenType', v)} disabled={!selectedWerkprocesId || isFinalized}>
                <SelectTrigger id="examentype-select">
                <SelectValue placeholder="Selecteer een type..." />
                </SelectTrigger>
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
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !afnameDatum && "text-muted-foreground"
                )}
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
                initialFocus
                disabled={isFinalized}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
      
      {selectedWerkproces && selectedStudent && selectedExamenType ? (
        <>
        {mode === 'samen' && !canDoJointAssessment && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Gezamenlijke Beoordeling Niet Mogelijk</AlertTitle>
                <AlertDescription>
                    Er moeten eerst twee individuele beoordelingen zijn ingevoerd voor dit examentype voordat u een gezamenlijke beoordeling kunt starten. Er zijn momenteel {individueleBeoordelingen.length} individuele beoordeling(en).
                </AlertDescription>
            </Alert>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2 space-y-4">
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
                           <ClipboardPaste className="h-4 w-4 text-muted-foreground"/>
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

            {selectedWerkproces.criteria.map((criterium: Criterium, index: number) => (
              <Card key={criterium.id}>
                <CardContent className="pt-6">
                 {mode === 'eigen' && (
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
                                  suppressHydrationWarning
                                  value={scores[criterium.id]?.opmerking || ''}
                                  onChange={(e) => handleCriteriumOpmerkingChange(criterium.id, e.target.value)}
                                  disabled={isFinalized}
                                  placeholder="Type uw opmerking hier."
                                />
                              </div>
                            </PopoverContent>
                          </Popover>
                        </div>
                        <RadioGroup
                          value={scores[criterium.id]?.score?.toString()}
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
                    </div>
                  )}

                  {mode === 'samen' && canDoJointAssessment && b1 && b2 && beoordelaar1 && beoordelaar2 && (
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
                                      suppressHydrationWarning
                                      value={scores[criterium.id]?.opmerking || ''}
                                      onChange={(e) => handleCriteriumOpmerkingChange(criterium.id, e.target.value)}
                                      disabled={isFinalized}
                                      placeholder="Type uw opmerking hier."
                                    />
                                </div>
                                </PopoverContent>
                            </Popover>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3">
                            <div className="flex flex-col space-y-2 p-3 bg-secondary/50 rounded-md">
                                <Label className="text-muted-foreground">{beoordelaar1.naam}</Label>
                                <p className="font-bold text-xl">{b1.scores[criterium.id]?.score}</p>
                                {b1.scores[criterium.id]?.opmerking && (
                                    <p className="text-sm italic text-muted-foreground">"{b1.scores[criterium.id].opmerking}"</p>
                                )}
                            </div>
                             <div className="flex flex-col space-y-2 p-3 bg-secondary/50 rounded-md">
                                <Label className="text-muted-foreground">{beoordelaar2.naam}</Label>
                                <p className="font-bold text-xl">{b2.scores[criterium.id]?.score}</p>
                                {b2.scores[criterium.id]?.opmerking && (
                                    <p className="text-sm italic text-muted-foreground">"{b2.scores[criterium.id].opmerking}"</p>
                                )}
                            </div>
                            <div className="flex flex-col justify-center">
                                <Label>Definitieve Score</Label>
                                 <RadioGroup
                                    value={scores[criterium.id]?.score?.toString()}
                                    onValueChange={(value) => handleScoreChange(criterium.id, value)}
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
                  )}
                </CardContent>
              </Card>
            ))}
             <Card>
                <CardHeader>
                    <Label htmlFor="opmerking" className="font-headline">Algemene Opmerking</Label>
                    <CardDescription>Voeg een algemene opmerking toe om de beoordeling toe te lichten.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea suppressHydrationWarning id="opmerking" value={opmerking} onChange={(e) => setOpmerking(e.target.value)} disabled={isFinalized} placeholder="Voer hier uw opmerking in..."/>
                </CardContent>
            </Card>
          </div>
          <div className="sticky top-20 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Resultaat</CardTitle>
                {selectedStudent && <CardDescription>Voor {selectedStudent.voornaam} {selectedStudent.achternaam}</CardDescription>}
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
                  {mode === 'eigen' ? 'Concept Opslaan' : 'Definitief Opslaan'}
                </Button>
                
                {currentBeoordelaar?.rol === 'examenfunctionaris' && gezamenlijkeBeoordeling?.status === 'definitief' && (
                    <Button className="w-full" onClick={handleMarkAsEntered}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Markeer als Ingevoerd
                    </Button>
                )}
              </CardFooter>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="text-base font-headline">Score Uitleg</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="text-sm text-muted-foreground space-y-1">
                        <li><span className="font-semibold text-foreground">0:</span> niet of nauwelijks</li>
                        <li><span className="font-semibold text-foreground">1:</span> enigszins</li>
                        <li><span className="font-semibold text-foreground">2:</span> grotendeels</li>
                        <li><span className="font-semibold text-foreground">3:</span> volledig</li>
                    </ul>
                </CardContent>
            </Card>
          </div>
        </div>
        </>
      ) : (
        <Card>
          <CardContent className="flex items-center justify-center h-64 text-center text-muted-foreground p-6">
              <div>
                <p>Selecteer een student, werkproces en examentype om te beginnen.</p>
              </div>
          </CardContent>
        </Card>
      )}
    </div>
    </TooltipProvider>
  );
}
