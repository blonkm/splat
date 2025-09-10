
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, FileWarning, ExternalLink } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { mockFormulieren } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export default function BestandenPage() {
    const { user } = useAuth();
    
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
                    Download de benodigde formulieren. De bestanden worden beheerd in Firebase Storage.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Beschikbare Formulieren</CardTitle>
                    <CardDescription>Download de benodigde PDF-formulieren voor de beoordelingen.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {mockFormulieren.length > 0 ? (
                        mockFormulieren.map(formulier => (
                            <div key={formulier.id} className="flex items-center justify-between p-3 rounded-md border bg-secondary/30">
                                <div className="flex items-center gap-3">
                                    <FileText className="h-5 w-5 text-primary" />
                                    <span className="font-medium">{formulier.naam}</span>
                                </div>
                                <Button asChild variant="outline" size="sm" disabled={formulier.url === '#'}>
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

            {user.rol === 'examenfunctionaris' && (
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Beheer Bestanden</CardTitle>
                        <CardDescription>Om formulieren toe te voegen of te wijzigen, gebruik de Firebase Console.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Button asChild variant="secondary">
                            <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                Open Firebase Console
                            </a>
                        </Button>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
