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
import { BotMessageSquare } from 'lucide-react';

export default function GebruikersPage() {
  const sortedBeoordelaars = [...mockBeoordelaars].sort((a, b) => a.naam.localeCompare(b.naam));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Gebruikersbeheer</CardTitle>
          <CardDescription>
            Een overzicht van alle beoordelaars in het systeem.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Naam</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedBeoordelaars.map((beoordelaar) => (
                <TableRow key={beoordelaar.id}>
                  <TableCell className="font-medium">{beoordelaar.naam}</TableCell>
                  <TableCell>{beoordelaar.email}</TableCell>
                  <TableCell className="capitalize">{beoordelaar.rol}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={beoordelaar.actief !== false ? 'success' : 'secondary'}>
                      {beoordelaar.actief !== false ? 'Actief' : 'Inactief'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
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
