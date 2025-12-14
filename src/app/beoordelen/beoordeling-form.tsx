
'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Student, Werkproces, Kerntaak, Criterium, Beoordeling, ExamenType, Beoordelaar } from '@/lib/types';
import { FileWarning, CheckCircle, Users, User, AlertTriangle, MessageSquare, Info } from 'lucide-react';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { TooltipProvider } from '@/components/ui/tooltip';
import { collection, doc, query, where, getDocs, Timestamp, onSnapshot } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { v4 as uuidv4 } from 'uuid';
import { useActiveUser } from '@/context/active-user-context';
import { BeoordelingHeader } from './components/beoordeling-header';
import { BeoordelingScores } from './components/beoordeling-scores';
import { BeoordelingResultaat } from './components/beoordeling-resultaat';
import { BeoordelingOpmerking } from './components/beoordeling-opmerking';

type CriteriumScore = {
  score?: number;
  opmerking?: string;
};

type Scores = { [criteriumId: string]: CriteriumScore };
type Mode = 'eigen' | 'samen';

export type WerkprocesWithKerntaakId = Werkproces & { kerntaakId: string };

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

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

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
      if (selectedBeoordelingId && selectedBeoordelingId !== 'eigen') {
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

  const handleScoreChange = (criteriumId: string, score: number) => {
    setScores((prevScores) => ({
      ...prevScores,
      [criteriumId]: { ...prevScores[criteriumId], score: score },
    }));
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
      scores: validatedScores,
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

  const pageTitle = mode === 'eigen' ? "Eigen Beoordeling" : "Gezamenlijke Beoordeling";
  const pageDescription = mode === 'eigen'
    ? "Voer een individuele beoordeling in voor een student."
    : "Vergelijk de individuele scores en stel de definitieve beoordeling vast.";

  if (!isClient) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-96 text-center text-muted-foreground p-6">
          <div>
            <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-4">Laden...</p>
          </div>
        </CardContent>
      </Card>
    );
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

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-lg font-semibold md:text-2xl font-headline">{pageTitle}</h1>
            <p className="text-muted-foreground">{pageDescription}</p>
          </div>
          <div className="flex gap-2">
            <Button variant={mode === 'eigen' ? 'default' : 'outline'} asChild>
              <Link href={`/beoordelen/eigen?${searchParams.toString()}`}><User className="mr-2 h-4 w-4" /> Eigen</Link>
            </Button>
            <Button variant={mode === 'samen' ? 'default' : 'outline'} asChild>
              <Link href={`/beoordelen/gezamenlijk?${searchParams.toString()}`}><Users className="mr-2 h-4 w-4" /> Gezamenlijk</Link>
            </Button>
          </div>
        </div>

        <BeoordelingHeader
            studenten={studenten}
            kerntaken={kerntaken}
            allWerkprocessen={allWerkprocessen}
            individueleBeoordelingen={individueleBeoordelingen}
            selectedStudentId={selectedStudentId}
            selectedWerkprocesId={selectedWerkprocesId}
            selectedExamenType={selectedExamenType}
            selectedBeoordelingId={selectedBeoordelingId}
            afnameDatum={afnameDatum}
            setAfnameDatum={setAfnameDatum}
            handleSelectionChange={handleSelectionChange}
            isFinalized={isFinalized}
            isLoading={{
                isStudentenLoading,
                isKerntakenLoading,
                isLoadingWerkprocessen
            }}
            isExamenfunctionaris={activeBeoordelaar.rol === 'examenfunctionaris'}
            mode={mode}
        />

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
                <BeoordelingScores
                    mode={mode}
                    canDoJointAssessment={canDoJointAssessment}
                    isFinalized={isFinalized}
                    werkprocesCriteria={werkprocesCriteria}
                    scores={scores}
                    setScores={setScores}
                    handleScoreChange={handleScoreChange}
                    handleCriteriumOpmerkingChange={handleCriteriumOpmerkingChange}
                    individueleBeoordelingen={individueleBeoordelingen}
                    selectedWerkproces={selectedWerkproces}
                    selectedStudent={selectedStudent}
                    selectedExamenType={selectedExamenType}
                    existingBeoordeling={existingBeoordeling}
                />
                 <BeoordelingOpmerking
                    opmerking={opmerking}
                    setOpmerking={setOpmerking}
                    isFinalized={isFinalized}
                />
              </div>
              <div className="sticky top-20 space-y-4">
                <BeoordelingResultaat
                    student={selectedStudent}
                    totaalScore={totaalScore}
                    maxScore={maxScore}
                    eindcijfer={eindcijfer}
                    canSubmit={!!canSubmit}
                    canDoJointAssessment={canDoJointAssessment}
                    isFinalized={isFinalized}
                    handleSave={handleSave}
                    handleMarkAsEntered={handleMarkAsEntered}
                    mode={mode}
                    isExamenfunctionaris={activeBeoordelaar.rol === 'examenfunctionaris'}
                    gezamenlijkeBeoordeling={gezamenlijkeBeoordeling}
                />
                <Card>
                  <CardHeader><CardTitle className="text-base font-headline">Score Uitleg</CardTitle></CardHeader>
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
              <div><p>Selecteer een student, werkproces en examentype om te beginnen.</p></div>
            </CardContent>
          </Card>
        )}
      </div>
    </TooltipProvider>
  );
}

    