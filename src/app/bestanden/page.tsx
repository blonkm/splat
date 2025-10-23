
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, FileWarning, EyeOff } from 'lucide-react';
import { useUser } from '@/firebase';
import { mockFormulieren } from '@/lib/data';
import { useMemo } from 'react';
import { Badge } from '@/components/ui/badge';


export default function BestandenPage() {
    const { user } = useUser();
    
    const beschikbareFormulieren = useMemo(() => {
        if (!user) return [];
        // In a real app, role would be a custom claim on the user object.
        // For this prototype, we'll assume non-anonymous users are 'examenfunctionaris'
        if (!user.isAnonymous) {
            return mockFormulieren;
        }
        return mockFormulieren.filter(f => !f.restricted);
    }, [user]);
    
    if (!user) {
        return (
           <Card>
            <CardContent className="flex items-center justify-center h-96 text-center text-muted-foreground p-6">
                <div>
                    <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-4">Log in om de bestanden te bekijken.</p>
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
            </Card>
        </div>
    );
}
