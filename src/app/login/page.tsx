'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { signInAnonymously } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, UserCheck, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { mockBeoordelaars } from '@/lib/data';
import { Beoordelaar } from '@/lib/types';
import { useActiveUser } from '@/context/active-user-context';


export default function SelectUserPage() {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [selectedBeoordelaar, setSelectedBeoordelaar] = useState<Beoordelaar | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { setActiveBeoordelaar } = useActiveUser();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleUserSelectClick = (beoordelaar: Beoordelaar) => {
    setSelectedBeoordelaar(beoordelaar);
    setError('');
    setPassword('');
  };

  const handleLogin = async () => {
    if (!selectedBeoordelaar || !password) {
        setError('Voer een wachtwoord in.');
        return;
    };
    
    // Check if the password is correct
    if (password !== selectedBeoordelaar.wachtwoord) {
        setError('Het ingevoerde wachtwoord is onjuist. Probeer het opnieuw.');
        setIsLoggingIn(false);
        return;
    }

    setIsLoggingIn(true);
    setError('');

    try {
      if (!auth.currentUser) {
        await signInAnonymously(auth);
      }
      setActiveBeoordelaar(selectedBeoordelaar);
      toast({
        title: 'Succesvol Ingelogd',
        description: `Welkom, ${selectedBeoordelaar.naam}.`,
      });
      router.push('/');
    } catch (error) {
      console.error("Anonymous sign-in failed", error);
      toast({
        variant: "destructive",
        title: "Inloggen Mislukt",
        description: "Kon geen anonieme sessie starten. Probeer het opnieuw.",
      });
    } finally {
        setIsLoggingIn(false);
        setSelectedBeoordelaar(null);
    }
  };
  
  const closeDialog = () => {
    setSelectedBeoordelaar(null);
  }

  const actieveBeoordelaars = mockBeoordelaars.filter(b => b.actief !== false);

  return (
    <>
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
                onClick={() => handleUserSelectClick(beoordelaar)}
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
                  Door een naam te selecteren, wordt er een tijdelijke, anonieme sessie gestart om uw werk veilig op te slaan. Er is een wachtwoord nodig.
              </p>
          </CardFooter>
        </Card>
      </div>

      <Dialog open={!!selectedBeoordelaar} onOpenChange={closeDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline">Wachtwoord Vereist</DialogTitle>
            <DialogDescription>
              Voer het wachtwoord in voor <strong>{selectedBeoordelaar?.naam}</strong> om verder te gaan.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="password-input" className="text-right">
                Wachtwoord
              </Label>
              <Input
                id="password-input"
                type="password"
                className="col-span-3"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            {error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        {error}
                    </AlertDescription>
                </Alert>
            )}
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={closeDialog}>Annuleren</Button>
            <Button onClick={handleLogin} disabled={isLoggingIn}>
              {isLoggingIn ? 'Bezig...' : 'Inloggen'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
