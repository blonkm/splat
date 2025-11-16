'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockBeoordelaars } from '@/lib/data';
import { BotMessageSquare, ListTree } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Kerntaak, Werkproces } from '@/lib/types';
import { collection, getDocs } from 'firebase/firestore';
import { useState, useEffect, useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

type WerkprocesWithKerntaak = Werkproces & { kerntaakId: string };

function GebruikersPageSkeleton() {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Naam</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>Gekoppelde Processen</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {[...Array(5)].map((_, i) => (
                    <TableRow key={i}>
                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-10" /></TableCell>
                        <TableCell className="text-right"><Skeleton className="h-6 w-16" /></TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

export default function GebruikersPage() {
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
            return werkprocessenSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), kerntaakId: kt.id } as WerkprocesWithKerntaak));
        });
        const werkprocessenArrays = await Promise.all(werkprocessenPromises);
        setAllWerkprocessen(werkprocessenArrays.flat());
        setIsLoadingWerkprocessen(false);
    }
    fetchAll();
  }, [firestore, kerntaken]);

  const processenPerDocent = useMemo(() => {
    const counts: { [docentId: string]: number } = {};
    allWerkprocessen.forEach(wp => {
        wp.beoordelaars?.forEach(docentId => {
            counts[docentId] = (counts[docentId] || 0) + 1;
        });
    });
    return counts;
  }, [allWerkprocessen]);
  
  const sortedBeoordelaars = [...mockBeoordelaars].sort((a, b) => a.naam.localeCompare(b.naam));
  const isLoading = isKerntakenLoading || isLoadingWerkprocessen;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Gebruikersbeheer</CardTitle>
          <CardDescription>
            Een overzicht van alle beoordelaars in het systeem en het aantal werkprocessen waaraan zij gekoppeld zijn.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {isLoading ? <GebruikersPageSkeleton /> : (
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Naam</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>
                        <div className="flex items-center gap-2">
                            <ListTree className="h-4 w-4"/>
                            Gekoppelde Processen
                        </div>
                    </TableHead>
                    <TableHead className="text-right">Status</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {sortedBeoordelaars.map((beoordelaar) => (
                    <TableRow key={beoordelaar.id}>
                    <TableCell className="font-medium">{beoordelaar.naam}</TableCell>
                    <TableCell>{beoordelaar.email}</TableCell>
                    <TableCell className="capitalize">{beoordelaar.rol}</TableCell>
                    <TableCell className="font-medium text-center">
                        {processenPerDocent[beoordelaar.id] || 0}
                    </TableCell>
                    <TableCell className="text-right">
                        <Badge variant={beoordelaar.actief !== false ? 'success' : 'secondary'}>
                        {beoordelaar.actief !== false ? 'Actief' : 'Inactief'}
                        </Badge>
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            )}
        </CardContent>
      </Card>
      <Card className="bg-accent/20 border-accent/50">
        <CardHeader className="flex-row gap-4 items-center">
            <BotMessageSquare className="h-8 w-8 text-accent-foreground/80" />
            <div>
                <CardTitle className="text-base font-semibold">
                    Gebruikers Wijzigen?
                </CardTitle>
                <CardDescription className="text-accent-foreground/90">
                    Vraag het aan de AI assistent!
                </CardDescription>
            </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Om een gebruiker toe te voegen, te wijzigen of te (de)activeren, kunt u dit simpelweg vragen in de chat. Bijvoorbeeld: <br />
            <span className="italic">"Voeg een nieuwe docent toe genaamd 'Jan Jansen' met email 'jjansen@test.com'."</span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
