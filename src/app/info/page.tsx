
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, DatabaseZap, Users } from 'lucide-react';

export default function InfoPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Over deze Applicatie</h1>
        <p className="text-muted-foreground">
          Belangrijke informatie over de huidige status van de applicatie.
        </p>
      </div>

      <Card className="border-primary/50 bg-primary/5">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <DatabaseZap className="h-6 w-6 text-primary" />
            Live Applicatie met Firebase Database
          </CardTitle>
          <CardDescription>
            Deze applicatie is nu direct verbonden met een live Firebase database. Alle wijzigingen die u maakt, worden in real-time opgeslagen.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-md border bg-background">
                <DatabaseZap className="h-8 w-8 text-green-600 shrink-0 mt-1" />
                <div>
                    <h3 className="font-semibold">Data wordt nu permanent opgeslagen</h3>
                    <p className="text-sm text-muted-foreground">
                        Alle gegevens die u invoert (zoals beoordelingen, nieuwe studenten, of feedback) worden direct opgeslagen in de live Firestore database. Deze data blijft bewaard, ook als u de browser sluit.
                    </p>
                </div>
            </div>
             <div className="flex items-start gap-4 p-4 rounded-md border bg-background">
                <Users className="h-8 w-8 text-blue-600 shrink-0 mt-1" />
                <div>
                    <h3 className="font-semibold">Inloggen met echte accounts</h3>
                    <p className="text-sm text-muted-foreground">
                        Het inlogsysteem maakt nu gebruik van Firebase Authentication. Als u inlogt of een account aanmaakt, wordt er een echte gebruiker aangemaakt in het systeem. De rollen (docent, examenfunctionaris) worden momenteel nog wel gesimuleerd op basis van uw e-mailadres.
                    </p>
                </div>
            </div>
        </CardContent>
      </Card>
       <Card>
         <CardHeader>
            <CardTitle className="text-base font-semibold">Volgende Stappen</CardTitle>
         </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                Nu de basis van de applicatie stabiel is en verbonden is met de database, kunnen we ons richten op het verfijnen van de workflows en het toevoegen van nieuwe functionaliteiten. Uw feedback via de knop rechtsonder is hierbij van onschatbare waarde.
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
