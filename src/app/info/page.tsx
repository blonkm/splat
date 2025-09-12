
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, DatabaseZap, Users } from 'lucide-react';

export default function InfoPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Over dit Prototype</h1>
        <p className="text-muted-foreground">
          Belangrijke informatie over de huidige status van de applicatie.
        </p>
      </div>

      <Card className="border-primary/50 bg-primary/5">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-primary" />
            Let op: Dit is een Prototype
          </CardTitle>
          <CardDescription>
            Deze applicatie is momenteel een interactief prototype, bedoeld om feedback te verzamelen over de werking en het gebruiksgemak.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-md border bg-background">
                <DatabaseZap className="h-8 w-8 text-destructive shrink-0 mt-1" />
                <div>
                    <h3 className="font-semibold">Data wordt niet permanent opgeslagen</h3>
                    <p className="text-sm text-muted-foreground">
                        Alle gegevens die u invoert (zoals beoordelingen, feedback of opmerkingen) worden alleen tijdelijk in uw browser onthouden. Zodra u de pagina ververst of de browser sluit, zal alle ingevoerde data gereset worden naar de beginstaat.
                    </p>
                </div>
            </div>
             <div className="flex items-start gap-4 p-4 rounded-md border bg-background">
                <Users className="h-8 w-8 text-destructive shrink-0 mt-1" />
                <div>
                    <h3 className="font-semibold">Inloggen is een simulatie</h3>
                    <p className="text-sm text-muted-foreground">
                        Het gebruikersmenu rechtsboven is een simulatie. U kunt wisselen tussen verschillende rollen (docent, examenfunctionaris) om de verschillen in de interface te zien. Er is geen echt wachtwoordsysteem; de applicatie is momenteel openbaar toegankelijk voor iedereen met de link.
                    </p>
                </div>
            </div>
        </CardContent>
      </Card>
       <Card>
         <CardHeader>
            <CardTitle className="text-base font-semibold">Doel van dit Prototype</CardTitle>
         </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                Het doel van deze fase is om waardevolle feedback te verzamelen over de voorgestelde workflow en de algehele gebruikerservaring. Voel u vrij om alles uit te proberen en uw bevindingen te delen via de zwevende feedback-knop rechtsonder. Alle input helpt ons om de definitieve versie beter te maken.
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
