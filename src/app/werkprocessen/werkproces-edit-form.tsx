
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Werkproces, Beoordelaar } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';

interface WerkprocesEditFormProps {
  werkproces: Werkproces & { kerntaakId: string };
  alleBeoordelaars: Beoordelaar[]; // This might be empty if not fetched
  onSave: (updatedWerkproces: Werkproces & { kerntaakId: string }) => void;
  onCancel: () => void;
}

export function WerkprocesEditForm({
  werkproces,
  alleBeoordelaars,
  onSave,
  onCancel,
}: WerkprocesEditFormProps) {
  const { toast } = useToast();
  const [selectedBeoordelaars, setSelectedBeoordelaars] = useState<string[]>(
    werkproces.beoordelaars || []
  );

  const handleCheckboxChange = (beoordelaarId: string, checked: boolean) => {
    setSelectedBeoordelaars((prev) =>
      checked
        ? [...prev, beoordelaarId]
        : prev.filter((id) => id !== beoordelaarId)
    );
  };

  const handleIdChange = (index: number, newId: string) => {
    const newSelection = [...selectedBeoordelaars];
    newSelection[index] = newId;
    setSelectedBeoordelaars(newSelection);
  };
  
  const addBeoordelaarField = () => {
    setSelectedBeoordelaars(prev => [...prev, '']);
  }

  const handleSubmit = () => {
    const validBeoordelaars = selectedBeoordelaars.filter(id => id.trim() !== '');
    if (validBeoordelaars.length !== 2) return;
    onSave({ ...werkproces, beoordelaars: validBeoordelaars });
  };
  
  const canSave = selectedBeoordelaars.filter(id => id.trim() !== '').length === 2;

  return (
    <div className="space-y-6">
      <div className="space-y-4 max-h-64 overflow-y-auto pr-4">
        {alleBeoordelaars.length > 0 ? alleBeoordelaars.map((beoordelaar) => (
          <div
            key={beoordelaar.id}
            className="flex items-center space-x-3 p-2 rounded-md hover:bg-secondary/50"
          >
            <Checkbox
              id={`beoordelaar-${beoordelaar.id}`}
              checked={selectedBeoordelaars.includes(beoordelaar.id)}
              onCheckedChange={(checked) =>
                handleCheckboxChange(beoordelaar.id, !!checked)
              }
            />
            <Label
              htmlFor={`beoordelaar-${beoordelaar.id}`}
              className="font-normal w-full"
            >
              {beoordelaar.naam} <span className="text-xs text-muted-foreground">({beoordelaar.rol})</span>
            </Label>
          </div>
        )) : (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Voer de unieke ID's van de twee beoordelaars handmatig in.
            </p>
            {selectedBeoordelaars.map((id, index) => (
               <div key={index} className="space-y-2">
                 <Label htmlFor={`beoordelaar-id-${index}`}>Beoordelaar {index + 1} ID</Label>
                 <Input 
                   id={`beoordelaar-id-${index}`}
                   value={id} 
                   onChange={(e) => handleIdChange(index, e.target.value)}
                   placeholder="bv. jansenp"
                 />
               </div>
            ))}
            {selectedBeoordelaars.length < 2 && (
              <Button variant="outline" size="sm" onClick={addBeoordelaarField}>
                Veld Toevoegen
              </Button>
            )}
          </div>
        )}
      </div>
      
      {!canSave && (
        <Alert variant="destructive" className="flex items-center gap-4">
            <AlertCircle className="h-5 w-5"/>
            <AlertDescription>
              Selecteer of voer precies twee beoordelaars in. U heeft er nu {selectedBeoordelaars.filter(id => id.trim() !== '').length} ingevuld.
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
