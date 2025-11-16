'use client';

import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUser } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { useActiveUser } from '@/context/active-user-context';
import Link from 'next/link';

function ProfileFormSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Profiel</CardTitle>
        <CardDescription>
          Werk hier je persoonlijke gegevens bij.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Naam</Label>
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Skeleton className="h-10 w-full" />
        </div>
      </CardContent>
      <CardFooter>
        <Button disabled>Opslaan</Button>
      </CardFooter>
    </Card>
  )
}

export default function ProfielPage() {
  const { user } = useUser();
  const { activeBeoordelaar } = useActiveUser();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
    if (activeBeoordelaar) {
      setName(activeBeoordelaar.naam || '');
      setEmail(activeBeoordelaar.email || '');
      setRole(activeBeoordelaar.rol || '');
    }
  }, [activeBeoordelaar]);

  if (!user || !activeBeoordelaar) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Profiel</CardTitle>
                <CardDescription>
                Selecteer een gebruiker om profielgegevens te zien.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Ga naar de loginpagina om een actieve gebruiker te selecteren.
                </p>
            </CardContent>
             <CardFooter>
                <Button asChild>
                    <Link href="/login">Naar Login</Link>
                </Button>
            </CardFooter>
        </Card>
    );
  }

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Actief Profiel</CardTitle>
            <CardDescription>
                Dit is de gebruiker die momenteel is geselecteerd voor deze sessie.
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Naam</Label>
                <Input id="name" value={name} disabled />
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} disabled />
            </div>
             <div className="space-y-2">
                <Label htmlFor="role">Rol</Label>
                <Input id="role" value={role} disabled className="capitalize"/>
            </div>
            </CardContent>
            <CardFooter>
                <p className="text-xs text-muted-foreground">Profielgegevens kunnen niet worden bewerkt.</p>
            </CardFooter>
        </Card>
    </div>
  );
}
