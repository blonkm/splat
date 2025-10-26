
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Shield } from 'lucide-react';


export default function GebruikersPage() {

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Gebruikersbeheer</CardTitle>
                    <CardDescription>
                        Wijs rollen toe aan gebruikers in het systeem.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Alert variant="destructive">
                        <Shield className="h-4 w-4" />
                        <AlertTitle>Functie Tijdelijk Uitgeschakeld</AlertTitle>
                        <AlertDescription>
                           Het gebruikersbeheer ondervindt momenteel technische problemen en is tijdelijk onbeschikbaar. De rest van de applicatie functioneert normaal.
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </div>
    );
}

