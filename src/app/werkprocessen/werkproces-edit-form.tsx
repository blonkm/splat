'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Werkproces, Beoordelaar } from '@/lib/types';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface WerkprocesEditFormProps {
  werkproces: Werkproces & { kerntaakId: string };
  alleBeoordelaars: Beoordelaar[];
  onSave: (updatedWerkproces: Werkproces & { kerntaakId: string }) => void;
  onCancel: () => void;
}

export function WerkprocesEditForm({
  werkproces,
  alleBeoordelaars,
  onSave,
  onCancel,
}: WerkprocesEditFormProps) {
  const initialBeoordelaars = werkproces.beoordelaars || [];
  const [beoordelaar1, setBeoordelaar1] = useState<string | undefined>(
    initialBeoordelaars[0]
  );
  const [beoordelaar2, setBeoordelaar2] = useState<string | undefined>(
    initialBeoordelaars[1]
  );

  const handleSubmit = () => {
    if (beoordelaar1 && beoordelaar2 && beoordelaar1 !== beoordelaar2) {
      onSave({ ...werkproces, beoordelaars: [beoordelaar1, beoordelaar2] });
    }
  };

  const canSave = beoordelaar1 && beoordelaar2 && beoordelaar1 !== beoordelaar2;

  const beschikbareBeoordelaars1 = alleBeoordelaars.filter(
    (b) => b.id !== beoordelaar2
  );
  const beschikbareBeoordelaars2 = alleBeoordelaars.filter(
    (b) => b.id !== beoordelaar1
  );

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="beoordelaar-1">Beoordelaar 1</Label>
          <Select value={beoordelaar1} onValueChange={setBeoordelaar1}>
            <SelectTrigger id="beoordelaar-1">
              <SelectValue placeholder="Selecteer een beoordelaar..." />
            </SelectTrigger>
            <SelectContent>
              {beschikbareBeoordelaars1.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.naam}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="beoordelaar-2">Beoordelaar 2</Label>
          <Select
            value={beoordelaar2}
            onValueChange={setBeoordelaar2}
            disabled={!beoordelaar1}
          >
            <SelectTrigger id="beoordelaar-2">
              <SelectValue placeholder="Selecteer een beoordelaar..." />
            </SelectTrigger>
            <SelectContent>
              {beschikbareBeoordelaars2.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.naam}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {!canSave && (
        <Alert variant="destructive" className="flex items-center gap-4">
          <AlertCircle className="h-5 w-5" />
          <AlertDescription>
            Selecteer twee verschillende beoordelaars.
          </AlertDescription>
        </Alert>
      )}

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Annuleren
        </Button>
        <Button type="button" onClick={handleSubmit} disabled={!canSave}>
          Opslaan
        </Button>
      </div>
    </div>
  );
}
