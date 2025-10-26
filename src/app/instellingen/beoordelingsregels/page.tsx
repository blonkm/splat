
'use client';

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
import { Checkbox } from '@/components/ui/checkbox';


export default function BeoordelingsregelsPage() {

  return (
    <div className="space-y-6">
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
    </div>
  );
}

