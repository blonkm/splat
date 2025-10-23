
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, LogIn } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // First, try to sign in
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: 'Succesvol Ingelogd',
        description: `Welkom terug, ${email}`,
      });
      router.push('/'); // Redirect to dashboard after login
    } catch (signInError: any) {
      // If sign in fails because the user does not exist, create a new account
      if (signInError.code === 'auth/user-not-found' || signInError.code === 'auth/invalid-credential') {
        try {
          await createUserWithEmailAndPassword(auth, email, password);
          toast({
            title: 'Account Aangemaakt & Ingelogd',
            description: `Welkom! Een nieuw account is voor u aangemaakt.`,
          });
          router.push('/'); // Redirect to dashboard
        } catch (signUpError: any) {
          let friendlyMessage = signUpError.message;
          if (signUpError.code === 'auth/weak-password') {
            friendlyMessage = 'Het wachtwoord is te zwak. Gebruik minimaal 6 karakters.';
          }
          setError(friendlyMessage);
        }
      } else {
        // Handle other sign-in errors (e.g., wrong password for an existing user)
        let friendlyMessage = signInError.message;
        if (signInError.code === 'auth/wrong-password' || signInError.code === 'auth/invalid-credential') {
            friendlyMessage = 'Het ingevoerde wachtwoord is onjuist. Probeer het opnieuw.';
        }
        setError(friendlyMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full min-h-[calc(100vh-8rem)] items-center justify-center">
      <Card className="w-full max-w-sm">
        <form onSubmit={handleLogin}>
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Inloggen</CardTitle>
            <CardDescription>
              Voer uw e-mailadres en wachtwoord in om in te loggen. Als het account niet bestaat, wordt er een voor u aangemaakt.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <div className="grid gap-2">
              <Label htmlFor="email">E-mailadres</Label>
              <Input
                id="email"
                type="email"
                placeholder="uw.email@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Wachtwoord</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                placeholder="Kies een wachtwoord (min. 6 karakters)"
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" type="submit" disabled={isLoading}>
              {isLoading ? 'Bezig met inloggen...' : 'Inloggen of Registreren'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
