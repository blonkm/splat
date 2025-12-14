
'use client';

import { Card, CardHeader, CardContent, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type BeoordelingOpmerkingProps = {
    opmerking: string;
    setOpmerking: (opmerking: string) => void;
    isFinalized: boolean;
}

export function BeoordelingOpmerking({ opmerking, setOpmerking, isFinalized }: BeoordelingOpmerkingProps) {
    return (
        <Card>
            <CardHeader>
                <Label htmlFor="opmerking" className="font-headline">Algemene Opmerking</Label>
                <CardDescription>Voeg een algemene opmerking toe om de beoordeling toe te lichten.</CardDescription>
            </CardHeader>
            <CardContent>
                <Textarea id="opmerking" value={opmerking} onChange={(e) => setOpmerking(e.target.value)} disabled={isFinalized} placeholder="Voer hier uw opmerking in..." />
            </CardContent>
        </Card>
    );
}

    