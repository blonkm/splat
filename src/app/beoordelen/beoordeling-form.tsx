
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
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Student, Werkproces, Kerntaak, Criterium, Beoordeling, ExamenType, Beoordelaar } from '@/lib/types';
import { FileWarning, CheckCircle, Users, User, AlertTriangle, MessageSquare, Calendar as CalendarIcon, Info, ClipboardPaste, Pencil } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Calendar } from "@/components/ui/calendar"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { collection, doc, query, where, getDocs, Timestamp, onSnapshot } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { v4 as uuidv4 } from 'uuid'; // To generate unique IDs
import { useActiveUser } from '@/context/active-user-context';
import { mockBeoordelaars } from '@/lib/data';

type CriteriumScore = {
  score?: number;
  opmerking?: string;
};

type Scores = { [criteriumId: string]: CriteriumScore };
type Mode = 'eigen' | 'samen';

type WerkprocesWithKerntaakId = Werkproces & { kerntaakId: string };

export default function BeoordelingForm({ modeParam, studentIdParam, werkprocesIdParam, examenTypeParam, beoordelingIdParam }: { modeParam: Mode, studentIdParam?: string, werkprocesIdParam?: string, examenTypeParam?: ExamenType, beoordelingIdParam?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { user } = useUser();
  const { activeBeoordelaar } = useActiveUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const currentBeoordelaar = activeBeoordelaar;

  const selectedStudentId = studentIdParam;
  const selectedWerkprocesId = werkprocesIdParam;
  const selectedExamenType = examenTypeParam;
  const selectedBeoordelingId = beoordelingIdParam;
  const mode = modeParam;

  const [scores, setScores] = useState<Scores>({});
  const [opmerking, setOpmerking] = useState('');
  const [afnameDatum, setAfnameDatum] = useState<Date>();

  const [individueleBeoordelingen, setIndividueleBeoordelingen] = useState<Beoordeling[]>([]);
  const [gezamenlijkeBeoordeling, setGezamenlijkeBeoordeling] = useState<Beoordeling | undefined>();

  // Data fetching from Firestore
  const { data: studenten, isLoading: isStudentenLoading } = useCollection<Student>(useMemoFirebase(() => firestore ? collection(firestore, 'studenten') : null, [firestore]));
  const { data: kerntaken, isLoading: isKerntakenLoading } = useCollection<Omit<Kerntaak, 'werkprocessen'>>(useMemoFirebase(() => firestore ? collection(firestore, 'kerntaken') : null, [firestore]));

  const [allWerkprocessen, setAllWerkprocessen] = useState<WerkprocesWithKerntaakId[]>([]);
  const [isLoadingWerkprocessen, setIsLoadingWerkprocessen] = useState(false);

  // Fetch all werkprocessen from all kerntaken
  useEffect(() => {
    if (!firestore || isKerntakenLoading || !kerntaken) return;
    if (kerntaken.length === 0 && !isKerntakenLoading) {
      setAllWerkprocessen([]);
      return;
    }

    setIsLoadingWerkprocessen(true);
    const fetchAll = async () => {
      try {
        const werkprocessenPromises = kerntaken.map(async (kt) => {
          const werkprocessenSnapshot = await getDocs(collection(firestore, `kerntaken/${kt.id}/werkprocessen`));
          return werkprocessenSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), kerntaakId: kt.id } as WerkprocesWithKerntaakId));
        });
        const werkprocessenArrays = await Promise.all(werkprocessenPromises);
        const allWps: WerkprocesWithKerntaakId[] = werkprocessenArrays.flat();
        setAllWerkprocessen(allWps);
      } catch (error) {
        console.error("Error fetching werkprocessen:", error);
        toast({ variant: 'destructive', title: 'Fout', description: 'Kon werkprocessen niet laden.' });
      } finally {
        setIsLoadingWerkprocessen(false);
      }
    }
    fetchAll();
  }, [firestore, kerntaken, isKerntakenLoading, toast]);

  const selectedWerkproces: WerkprocesWithKerntaakId | undefined = useMemo(
    () => allWerkprocessen.find((wp) => wp.id === selectedWerkprocesId),
    [selectedWerkprocesId, allWerkprocessen]
  );

  const criteriaQuery = useMemoFirebase(() => {
    if (!firestore || !selectedWerkproces) return null;
    return collection(firestore, `kerntaken/${selectedWerkproces.kerntaakId}/werkprocessen/${selectedWerkproces.id}/criteria`);
  }, [firestore, selectedWerkproces]);

  const { data: werkprocesCriteria, isLoading: areCriteriaLoading } = useCollection<Criterium>(criteriaQuery);

  // Fetch existing beoordelingen
  useEffect(() => {
    if (!firestore || !selectedStudentId || !selectedWerkprocesId || !selectedExamenType) {
      setIndividueleBeoordelingen([]);
      setGezamenlijkeBeoordeling(undefined);
      return;
    };

    const beoordelingenRef = collection(firestore, 'studenten', selectedStudentId, 'beoordelingen');
    const q = query(beoordelingenRef, where('werkprocesId', '==', selectedWerkprocesId), where('examenType', '==', selectedExamenType));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allBeoordelingen = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Beoordeling));
      setIndividueleBeoordelingen(allBeoordelingen.filter(b => b.type === 'individueel'));
      setGezamenlijkeBeoordeling(allBeoordelingen.find(b => b.type === 'gezamenlijk'));
    }, (error) => {
      console.error("Error fetching assessments: ", error);
      toast({
        variant: "destructive",
        title: "Fout bij laden",
        description: "Kon de bestaande beoordelingen niet ophalen.",
      });
    });

    return () => unsubscribe();
  }, [firestore, selectedStudentId, selectedWerkprocesId, selectedExamenType, toast]);


  const canDoJointAssessment = individueleBeoordelingen.length >= 2;

  const existingBeoordeling = useMemo(() => {
    if (!currentBeoordelaar) return undefined;

    if (mode === 'eigen') {
      if (selectedBeoordelingId) {
        return individueleBeoordelingen.find(b => b.id === selectedBeoordelingId);
      }
      return individueleBeoordelingen.find(b => b.beoordelaarIds.includes(currentBeoordelaar.id!));
    }

    return gezamenlijkeBeoordeling;
  }, [mode, individueleBeoordelingen, gezamenlijkeBeoordeling, currentBeoordelaar, selectedBeoordelingId]);

  useEffect(() => {
    if (existingBeoordeling) {
      setScores(existingBeoordeling.scores);
      setOpmerking(existingBeoordeling.opmerking || '');
      setAfnameDatum(existingBeoordeling.afnameDatum ? new Date(existingBeoordeling.afnameDatum) : new Date());
    } else {
      // Only reset if we are not loading a new set of beoordelingen
      setScores({});
      setOpmerking('');
      setAfnameDatum(new Date());
    }
  }, [existingBeoordeling]);


  const selectedStudent: Student | undefined = useMemo(
    () => studenten?.find((s) => s.id === selectedStudentId),
    [selectedStudentId, studenten]
  );

  const handleSelectionChange = (key: 'studentId' | 'werkprocesId' | 'examenType' | 'beoordelingId', value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (key === 'beoordelingId' && value === 'eigen') {
      params.delete('beoordelingId');
    } else {
      params.set(key, value);
    }
    
    if (key === 'studentId') {
      params.delete('werkprocesId'); // Reset werkproces when student changes
      params.delete('examenType');
      params.delete('beoordelingId');
    }
    if (key === 'werkprocesId') {
      params.delete('examenType');
      params.delete('beoordelingId');
    }
    if (key === 'examenType') {
      params.delete('beoordelingId');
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

  const handleCriteriumOpmerkingChange = (criteriumId: string, opmerking: string) => {
    setScores((prevScores) => ({
      ...prevScores,
      [criteriumId]: { ...prevScores[criteriumId], opmerking: opmerking },
    }));
  };

  const { totaalScore, maxScore, eindcijfer } = useMemo(() => {
    if (!werkprocesCriteria) {
      return { totaalScore: 0, maxScore: 0, eindcijfer: 0 };
    }
    const maxScore = werkprocesCriteria.length * 3;
    const totaalScore = Object.values(scores).reduce((sum, val) => sum + (val.score || 0), 0);
    const calculatedGrade = maxScore > 0 ? (totaalScore / maxScore) * 9 + 1 : 1;
    const eindcijfer = Math.min(10, Math.max(1, calculatedGrade));
    return { totaalScore, maxScore, eindcijfer };
  }, [scores, werkprocesCriteria]);

  const areAllCriteriaScored = useMemo(() => {
    if (areCriteriaLoading || !werkprocesCriteria || werkprocesCriteria.length === 0) return false;
    return werkprocesCriteria.every(
      (c) => typeof scores[c.id]?.score === 'number'
    );
  }, [scores, werkprocesCriteria, areCriteriaLoading]);

  const canSubmit = selectedStudent && selectedWerkproces && selectedExamenType && (werkprocesCriteria?.length ?? 0) > 0 && areAllCriteriaScored && currentBeoordelaar && afnameDatum;
  const isFinalized = gezamenlijkeBeoordeling?.status === 'definitief' || gezamenlijkeBeoordeling?.status === 'ingevoerd';

  const handleSave = () => {
    if (!canSubmit || !currentBeoordelaar || !firestore) return;

    let beoordelaars: string[];
    let beoordelingId: string;

    if (mode === 'eigen') {
      if (existingBeoordeling) {
        beoordelingId = existingBeoordeling.id;
        beoordelaars = existingBeoordeling.beoordelaarIds;
      } else {
        beoordelingId = uuidv4();
        beoordelaars = [currentBeoordelaar.id!];
      }
    } else {
      beoordelingId = existingBeoordeling?.id || uuidv4();
      beoordelaars = individueleBeoordelingen.flatMap(b => b.beoordelaarIds);
    }

    const beoordelingRef = doc(firestore, 'studenten', selectedStudentId!, 'beoordelingen', beoordelingId);

    // Filter out any criteria that don't have a defined score
    // This ensures the saved scores match the expected type
    const validatedScores: { [criteriumId: string]: { score: number; opmerking?: string } } = {};
    Object.entries(scores).forEach(([criteriumId, scoreData]) => {
      if (typeof scoreData.score === 'number') {
        validatedScores[criteriumId] = {
          score: scoreData.score,
          ...(scoreData.opmerking ? { opmerking: scoreData.opmerking } : {})
        };
      }
    });

    const newBeoordeling: Beoordeling = {
      id: beoordelingId,
      studentId: selectedStudentId!,
      werkprocesId: selectedWerkprocesId!,
      examenType: selectedExamenType!,
      beoordelaarIds: beoordelaars,
      scores: validatedScores, // Use validated scores instead of raw scores
      totaalScore,
      maxScore,
      eindcijfer,
      datum: Timestamp.now().toDate().toISOString(),
      afnameDatum: afnameDatum.toISOString(),
      type: mode === 'eigen' ? 'individueel' : 'gezamenlijk',
      status: mode === 'eigen' ? 'concept' : 'definitief',
      opmerking,
    };

    const { id, ...dataToSave } = newBeoordeling;

    setDocumentNonBlocking(beoordelingRef, dataToSave, { merge: true });

    toast({
      title: "Beoordeling Opgeslagen",
      description: `De beoordeling voor ${selectedStudent?.voornaam} ${selectedStudent?.achternaam} is opgeslagen in de database.`,
    });

    if (mode === 'samen' || (mode === 'eigen' && existingBeoordeling)) {
      router.push(`/studenten/${selectedStudentId}`);
    }
  };

  const handleMarkAsEntered = () => {
    if (!gezamenlijkeBeoordeling || currentBeoordelaar?.rol !== 'examenfunctionaris' || !firestore) return;

    const updatedBeoordeling = { status: 'ingevoerd' };
    const beoordelingRef = doc(firestore, 'studenten', selectedStudentId!, 'beoordelingen', gezamenlijkeBeoordeling.id);

    setDocumentNonBlocking(beoordelingRef, updatedBeoordeling, { merge: true });

    toast({
      title: "Beoordeling Ingelogd",
      description: `De beoordeling is gemarkeerd als ingevoerd in het SPL-systeem.`,
    });
    router.push(`/studenten/${selectedStudentId}`);
  }

  const getWerkprocesDisplayName = (wp: Werkproces) => {
    return `${wp.id} ${wp.naam}`;
  }


  if (!user || !activeBeoordelaar) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-96 text-center text-muted-foreground p-6">
          <div>
            <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-4">Selecteer een gebruiker om een beoordeling te starten.</p>
            <Button asChild variant="link">
              <Link href="/login">Ga naar de login pagina</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const [b1, b2, ...otherBeoordelingen] = individueleBeoordelingen;

  const isExamenfunctionaris = activeBeoordelaar.rol === 'examenfunctionaris';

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
            <Select value={selectedStudentId} onValueChange={(v) => handleSelectionChange('studentId', v)} disabled={isFinalized || isStudentenLoading}>
              <SelectTrigger id="student-select">
                <SelectValue placeholder="Selecteer een student..." />
              </SelectTrigger>
              <SelectContent>
                {studenten?.map((student) => (
                  <SelectItem key={student.id} value={student.id}>
                    {student.voornaam} {student.achternaam}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="lg:col-span-1">
            <Label htmlFor="werkproces-select">Werkproces</Label>
            <Select value={selectedWerkprocesId} onValueChange={(v) => handleSelectionChange('werkprocesId', v)} disabled={!selectedStudentId || isFinalized || isKerntakenLoading || isLoadingWerkprocessen}>
              <SelectTrigger id="werkproces-select">
                <SelectValue placeholder="Selecteer een werkproces..." />
              </SelectTrigger>
              <SelectContent>
                {kerntaken?.map((kerntaak, index) => (
                  <SelectGroup key={kerntaak.id}>
                    <SelectLabel>{kerntaak.naam}</SelectLabel>
                    {allWerkprocessen.filter(wp => wp.kerntaakId === kerntaak.id).map((wp) => (
                      <SelectItem key={wp.id} value={wp.id}>
                        {getWerkprocesDisplayName(wp)}
                      </SelectItem>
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

        {selectedWerkproces && selectedStudent && selectedExamenType ? (
          <>
            {mode === 'samen' && !canDoJointAssessment && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Gezamenlijke Beoordeling Niet Mogelijk</AlertTitle>
                <AlertDescription>
                  Er moeten eerst minimaal twee individuele beoordelingen zijn ingevoerd voor dit examentype voordat u een gezamenlijke beoordeling kunt starten. Er zijn momenteel {individueleBeoordelingen.length} individuele beoordeling(en).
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

                {werkprocesCriteria?.map((criterium: Criterium, index: number) => (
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

                      {mode === 'samen' && canDoJointAssessment && b1 && b2 && (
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
                              <Label className="text-muted-foreground">Beoordelaar 1</Label>
                              <p className="font-bold text-xl">{b1.scores[criterium.id]?.score}</p>
                              {b1.scores[criterium.id]?.opmerking && (
                                <p className="text-sm italic text-muted-foreground">"{b1.scores[criterium.id].opmerking}"</p>
                              )}
                            </div>
                            <div className="flex flex-col space-y-2 p-3 bg-secondary/50 rounded-md">
                              <Label className="text-muted-foreground">Beoordelaar 2</Label>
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
                    <Textarea id="opmerking" value={opmerking} onChange={(e) => setOpmerking(e.target.value)} disabled={isFinalized} placeholder="Voer hier uw opmerking in..." />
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
                      <Pencil className="mr-2 h-4 w-4" />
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
