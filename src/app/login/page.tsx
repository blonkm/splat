'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { signInAnonymously, type User } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { mockBeoordelaars } from '@/lib/data';
import { Beoordelaar } from '@/lib/types';
import { UserCheck, Users } from 'lucide-react';
import { useActiveUser } from '@/context/active-user-context';


export default function SelectUserPage() {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { setActiveBeoordelaar } = useActiveUser();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleSelectUser = async (beoordelaar: Beoordelaar) => {
    setIsLoggingIn(true);
    try {
      if (!auth.currentUser) {
        await signInAnonymously(auth);
      }
      setActiveBeoordelaar(beoordelaar);
      toast({
        title: 'Succesvol Ingelogd',
        description: `Welkom, ${beoordelaar.naam}.`,
      });
      router.push('/');
    } catch (error) {
      console.error("Anonymous sign-in failed", error);
      toast({
        variant: "destructive",
        title: "Inloggen Mislukt",
        description: "Kon geen anonieme sessie starten. Probeer het opnieuw.",
      });
      setIsLoggingIn(false);
    }
  };

  const actieveBeoordelaars = mockBeoordelaars.filter(b => b.actief !== false);

  return (
    <div className="flex h-full min-h-[calc(100vh-8rem)] items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-headline flex items-center gap-2">
            <Users className="h-6 w-6"/>
            Wie is er aan het beoordelen?
          </CardTitle>
          <CardDescription>
            Selecteer je naam uit de lijst om de sessie te starten. Je werk wordt onder jouw naam opgeslagen.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {actieveBeoordelaars.map((beoordelaar) => (
            <Button
              key={beoordelaar.id}
              variant="outline"
              className="h-auto justify-start p-4"
              onClick={() => handleSelectUser(beoordelaar)}
              disabled={isLoggingIn}
            >
              <div className="flex flex-col items-start">
                  <span className="font-semibold">{beoordelaar.naam}</span>
                  <span className="text-sm text-muted-foreground capitalize">{beoordelaar.rol}</span>
              </div>
            </Button>
          ))}
        </CardContent>
         <CardFooter>
            <p className="text-xs text-muted-foreground">
                Door een naam te selecteren, wordt er een tijdelijke, anonieme sessie gestart om uw werk veilig op te slaan. Er is geen wachtwoord nodig.
            </p>
         </CardFooter>
      </Card>
    </div>
  );
};
