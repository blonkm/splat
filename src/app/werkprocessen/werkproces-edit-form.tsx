
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Werkproces, Beoordelaar } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface WerkprocesEditFormProps {
  werkproces: Werkproces;
  alleBeoordelaars: Beoordelaar[];
  onSave: (updatedWerkproces: Werkproces) => void;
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

  const handleSubmit = () => {
    onSave({ ...werkproces, beoordelaars: selectedBeoordelaars });
    toast({
        title: "Wijzigingen Opgeslagen",
        description: `Beoordelaars voor ${werkproces.id} zijn bijgewerkt.`
    })
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4 max-h-64 overflow-y-auto pr-4">
        {alleBeoordelaars.map((beoordelaar) => (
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
              {beoordelaar.naam}
            </Label>
          </div>
        ))}
      </div>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Annuleren
        </Button>
        <Button type="button" onClick={handleSubmit}>
          Opslaan
        </Button>
      </div>
    </div>
  );
}
