
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, User } from 'lucide-react';

export default function BeoordelenHubPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Beoordelen</h1>
        <p className="text-muted-foreground">
          Kies het type beoordeling dat je wilt starten.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <User className="h-6 w-6 text-primary" />
              Eigen Beoordeling
            </CardTitle>
            <CardDescription>
              Voer een individuele beoordeling in voor een student. Dit is de eerste stap in het beoordelingsproces.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/beoordelen/eigen">Start Eigen Beoordeling</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <Users className="h-6 w-6 text-primary" />
                Gezamenlijke Beoordeling
            </CardTitle>
            <CardDescription>
              Start een gezamenlijke beoordeling nadat twee individuele beoordelingen zijn afgerond om tot een definitief cijfer te komen.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
               <Link href="/beoordelen/gezamenlijk">Start Gezamenlijke Beoordeling</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
       <Card className="bg-secondary border-dashed">
         <CardHeader>
            <CardTitle className="text-base font-semibold">Workflow</CardTitle>
         </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
            <li>Twee beoordelaars voeren onafhankelijk van elkaar een 'Eigen Beoordeling' in.</li>
            <li>Zodra beide 'Eigen Beoordelingen' compleet zijn, kan een 'Gezamenlijke Beoordeling' gestart worden.</li>
            <li>Tijdens de 'Gezamenlijke Beoordeling' worden de scores vergeleken en wordt een definitief cijfer vastgesteld.</li>
            <li>De examenfunctionaris markeert de definitieve beoordeling als 'Ingevoerd' in het systeem.</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
