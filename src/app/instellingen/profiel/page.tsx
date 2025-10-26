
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
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.displayName || '');
      setEmail(user.email || (user.isAnonymous ? 'anoniem@example.com' : ''));
    }
  }, [user]);

  if (!user) {
    return <ProfileFormSkeleton />;
  }

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Profiel</CardTitle>
            <CardDescription>
                Werk hier je persoonlijke gegevens bij. Functie is momenteel niet actief.
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Naam</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} disabled />
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled />
            </div>
            </CardContent>
            <CardFooter>
            <Button disabled>Opslaan</Button>
            </CardFooter>
        </Card>
    </div>
  );
}
