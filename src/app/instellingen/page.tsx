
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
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

export default function InstellingenPage() {
  const { user } = useUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.displayName || '');
      setEmail(user.email || (user.isAnonymous ? 'anoniem@example.com' : ''));
    }
  }, [user]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Instellingen</h1>
        <p className="text-muted-foreground">
          Beheer hier je account- en applicatie-instellingen.
        </p>
      </div>
      <Tabs defaultValue="profiel" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profiel">Profiel</TabsTrigger>
          <TabsTrigger value="beoordelingsregels">Beoordelingsregels</TabsTrigger>
          <TabsTrigger value="gebruikers">Gebruikers</TabsTrigger>
        </TabsList>
        <TabsContent value="profiel">
          {!user ? <ProfileFormSkeleton /> : (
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
          )}
        </TabsContent>
        <TabsContent value="beoordelingsregels">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Beoordelingsregels</CardTitle>
              <CardDescription>
                Configureer hier de standaardinstellingen voor beoordelingen.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="grading-formula">Cijferformule</Label>
                <Input
                  id="grading-formula"
                  defaultValue="(totaalScore / maxScore) * 9 + 1"
                  disabled
                />
                 <p className="text-xs text-muted-foreground">De cijferformule is momenteel niet aanpasbaar.</p>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="enable-cesuur" defaultChecked />
                <label
                  htmlFor="enable-cesuur"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Cesuur toepassen (cijfer 1 bij 0 punten)
                </label>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Wijzigingen Opslaan</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="gebruikers">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Gebruikersbeheer</CardTitle>
              <CardDescription>
                Voeg nieuwe gebruikers toe of beheer bestaande.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <p className="text-sm text-muted-foreground">Deze functie is binnenkort beschikbaar.</p>
            </CardContent>
            <CardFooter>
              <Button disabled>Nieuwe Gebruiker</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
