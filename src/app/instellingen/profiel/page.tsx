'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { useActiveUser } from '@/context/active-user-context';
import type { Kerntaak, Werkproces } from '@/lib/types';
import { collection, getDocs } from 'firebase/firestore';
import { Badge } from '@/components/ui/badge';
import { ListChecks } from 'lucide-react';


type WerkprocesWithKerntaak = Werkproces & { kerntaakNaam: string; kerntaakId: string; }

function ProfilePageSkeleton() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <Skeleton className="h-7 w-32" />
                    <Skeleton className="h-5 w-48" />
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                     <div className="space-y-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                </CardContent>
            </Card>
            <Card>
                 <CardHeader>
                    <Skeleton className="h-7 w-48" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-24 w-full" />
                </CardContent>
            </Card>
        </div>
    )
}

export default function ProfielPage() {
  const { user } = useUser();
  const { activeBeoordelaar } = useActiveUser();
  const firestore = useFirestore();

  const { data: kerntaken, isLoading: isKerntakenLoading } = useCollection<Omit<Kerntaak, 'werkprocessen'>>(useMemoFirebase(() => firestore ? collection(firestore, 'kerntaken') : null, [firestore]));
  
  const [allWerkprocessen, setAllWerkprocessen] = useState<WerkprocesWithKerntaak[]>([]);
  const [isLoadingWerkprocessen, setIsLoadingWerkprocessen] = useState(false);

  useEffect(() => {
    if (!firestore || !kerntaken || kerntaken.length === 0) return;
    setIsLoadingWerkprocessen(true);
    const fetchAll = async () => {
        const werkprocessenPromises = kerntaken.map(async (kt) => {
            const werkprocessenSnapshot = await getDocs(collection(firestore, `kerntaken/${kt.id}/werkprocessen`));
            return werkprocessenSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), kerntaakId: kt.id, kerntaakNaam: kt.naam } as WerkprocesWithKerntaak));
        });
        const werkprocessenArrays = await Promise.all(werkprocessenPromises);
        setAllWerkprocessen(werkprocessenArrays.flat());
        setIsLoadingWerkprocessen(false);
    }
    fetchAll();
  }, [firestore, kerntaken]);


  const gekoppeldeWerkprocessen = useMemo(() => {
    if (!activeBeoordelaar) return [];
    return allWerkprocessen.filter(wp => wp.beoordelaars?.includes(activeBeoordelaar.id));
  }, [allWerkprocessen, activeBeoordelaar]);

  const processenPerKerntaak = useMemo(() => {
      const groepering: { [key: string]: { kerntaakNaam: string, processen: Werkproces[] } } = {};
      gekoppeldeWerkprocessen.forEach(wp => {
          if (!groepering[wp.kerntaakId]) {
              groepering[wp.kerntaakId] = { kerntaakNaam: wp.kerntaakNaam, processen: [] };
          }
          groepering[wp.kerntaakId].processen.push(wp);
      });
      return Object.values(groepering);
  }, [gekoppeldeWerkprocessen]);
  
  const isLoading = isKerntakenLoading || isLoadingWerkprocessen;


  if (!user || !activeBeoordelaar) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Profiel</CardTitle>
                <CardDescription>
                Selecteer een gebruiker om profielgegevens te zien.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Ga naar de loginpagina om een actieve gebruiker te selecteren.
                </p>
            </CardContent>
             <CardFooter>
                <Button asChild>
                    <Link href="/login">Naar Login</Link>
                </Button>
            </CardFooter>
        </Card>
    );
  }

  if (isLoading) {
      return <ProfilePageSkeleton />;
  }

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Mijn Profiel</CardTitle>
            <CardDescription>
                Dit zijn de gegevens die in het systeem bekend zijn voor de actieve gebruiker.
            </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="name">Naam</Label>
                    <Input id="name" value={activeBeoordelaar.naam} disabled />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="afkorting">Afkorting</Label>
                    <Input id="afkorting" value={activeBeoordelaar.afkorting} disabled />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={activeBeoordelaar.email} disabled />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="role">Rol</Label>
                    <Input id="role" value={activeBeoordelaar.rol} disabled className="capitalize"/>
                </div>
                <div className="space-y-2 md:col-span-2">
                     <Label>Status</Label>
                     <div>
                        <Badge variant={activeBeoordelaar.actief !== false ? 'success' : 'destructive'}>
                            {activeBeoordelaar.actief !== false ? 'Actief' : 'Inactief'}
                        </Badge>
                     </div>
                </div>
            </CardContent>
            <CardFooter>
                <p className="text-xs text-muted-foreground">Profielgegevens kunnen niet via deze pagina worden bewerkt. Vraag de AI assistent om wijzigingen.</p>
            </CardFooter>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <ListChecks className="h-6 w-6 text-primary"/>
                    Gekoppelde Werkprocessen
                </CardTitle>
                <CardDescription>
                    Een overzicht van alle werkprocessen waar u als beoordelaar aan gekoppeld bent.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {gekoppeldeWerkprocessen.length === 0 ? (
                    <p className="text-muted-foreground italic">U bent momenteel aan geen enkel werkproces gekoppeld als beoordelaar.</p>
                ) : (
                    <div className="space-y-4">
                        {processenPerKerntaak.map(groep => (
                            <div key={groep.kerntaakNaam}>
                                <h3 className="font-semibold mb-2">{groep.kerntaakNaam}</h3>
                                <ul className="space-y-2">
                                    {groep.processen.map(wp => (
                                        <li key={wp.id} className="flex items-center justify-between p-3 rounded-md border bg-secondary/50">
                                            <span className="font-medium">{wp.id} {wp.naam}</span>
                                            <Button asChild size="sm" variant="outline">
                                                <Link href="/werkprocessen">Wijzig</Link>
                                            </Button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    </div>
  );
}
