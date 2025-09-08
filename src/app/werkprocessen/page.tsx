import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { mockKerntaken } from '@/lib/data';
import { Werkproces } from '@/lib/types';

export default function WerkprocessenPage() {
  
  const getWerkprocesDisplayName = (werkproces: Werkproces, kerntaakNaam: string) => {
    const werkprocesNummer = werkproces.id.split('-').pop();
    const kerntaakNummer = kerntaakNaam.replace('Kerntaak ', '');
    return `${werkprocesNummer} ${werkproces.naam} (${kerntaakNummer})`;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Werkprocessen Beheer
        </h1>
        <div className="ml-auto">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Nieuwe Kerntaak
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        <Accordion type="multiple" defaultValue={mockKerntaken.map(kt => kt.id)} className="w-full space-y-4">
          {mockKerntaken.map((kerntaak) => (
            <AccordionItem value={kerntaak.id} key={kerntaak.id} className="border-b-0">
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                <AccordionTrigger className="px-6 py-4 text-base font-semibold font-headline hover:no-underline">
                  {kerntaak.naam}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4">
                    {kerntaak.werkprocessen.map((werkproces) => (
                      <div
                        key={werkproces.id}
                        className="flex items-center justify-between rounded-md border p-4"
                      >
                        <div>
                          <p className="font-medium">{getWerkprocesDisplayName(werkproces, kerntaak.naam)}</p>
                          <p className="text-sm text-muted-foreground">
                            {werkproces.criteria.length} criteria
                          </p>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Bewerk</DropdownMenuItem>
                            <DropdownMenuItem>Criteria beheren</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              Verwijder
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    ))}
                     <Button variant="outline" className="w-full mt-4">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Nieuw Werkproces Toevoegen
                    </Button>
                  </div>
                </AccordionContent>
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
