'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, FileWarning, EyeOff } from 'lucide-react';
import { useUser } from '@/firebase';
import { mockFormulieren } from '@/lib/data';
import { useMemo } from 'react';
import { Badge } from '@/components/ui/badge';
import { useActiveUser } from '@/context/active-user-context';
import Link from 'next/link';


export default function BestandenPage() {
    const { user } = useUser();
    const { activeBeoordelaar } = useActiveUser();
    
    const beschikbareFormulieren = useMemo(() => {
        if (!user || !activeBeoordelaar) return [];
        // Show all forms if user is an 'examenfunctionaris'
        if (activeBeoordelaar.rol === 'examenfunctionaris') {
            return mockFormulieren;
        }
        // Otherwise, filter out restricted forms
        return mockFormulieren.filter(f => !f.restricted);
    }, [user, activeBeoordelaar]);
    
    if (!user || !activeBeoordelaar) {
        return (
           <Card>
            <CardContent className="flex items-center justify-center h-96 text-center text-muted-foreground p-6">
                <div>
                    <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-4">Selecteer een gebruiker om de bestanden te bekijken.</p>
                     <Button asChild variant="link">
                        <Link href="/login">Ga naar de login pagina</Link>
                    </Button>
                </div>
            </CardContent>
          </Card>
        )
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-lg font-semibold md:text-2xl font-headline">Bestanden</h1>
                <p className="text-muted-foreground">
                    Download de benodigde formulieren.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Beschikbare Formulieren</CardTitle>
                    <CardDescription>Download de benodigde PDF-formulieren voor de beoordelingen.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {beschikbareFormulieren.length > 0 ? (
                        beschikbareFormulieren.map(formulier => (
                            <div key={formulier.id} className="flex items-center justify-between p-3 rounded-md border bg-secondary/30">
                                <div className="flex items-center gap-3">
                                    {formulier.restricted ? <EyeOff className="h-5 w-5 text-destructive" /> : <FileText className="h-5 w-5 text-primary" />}
                                    <span className="font-medium">{formulier.naam}</span>
                                     {formulier.restricted && <Badge variant="destructive">Vertrouwelijk</Badge>}
                                </div>
                                <Button asChild variant="outline" size="sm">
                                    <a href={formulier.url} target="_blank" rel="noopener noreferrer">
                                        <Download className="mr-2 h-4 w-4" />
                                        Download
                                    </a>
                                </Button>
                            </div>
                        ))
                    ) : (
                        <div className="flex items-center justify-center h-24 text-center text-muted-foreground p-6 rounded-md border border-dashed">
                            <p>Er zijn momenteel geen formulieren beschikbaar.</p>
                        </div>
                    )}
                </CardContent>
                 <CardFooter>
                    <p className="text-xs text-muted-foreground">
                        Bestanden met de markering 'Vertrouwelijk' zijn alleen zichtbaar voor een examenfunctionaris.
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
