import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HardHat } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="flex h-full min-h-[calc(100vh-8rem)] items-center justify-center p-4">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                <HardHat className="h-10 w-10 text-primary" />
            </div>
          <CardTitle className="mt-4 text-2xl font-headline">
            Momenteel in Onderhoud
          </CardTitle>
          <CardDescription>
            De applicatie is tijdelijk niet beschikbaar vanwege gepland onderhoud. We zijn snel weer terug!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Onze excuses voor het ongemak.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
