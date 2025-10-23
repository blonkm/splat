
import type { Formulier } from '../types';

const BUCKET_URL = 'https://storage.cloud.google.com/examen-epi/formulieren';

export const mockFormulieren: Formulier[] = [
  {
    id: 'k1',
    naam: 'Examenformulier K1',
    url: `https://epiaruba-my.sharepoint.com/:b:/p/pmvanderblonk/EVcQiOEGfo1Cl83laLz8xXoBF_emDfphZ6odpTAPCzUN8w?e=TfHhHd`
  },
  {
    id: 'k2',
    naam: 'Examenformulier K2',
    url: `https://epiaruba-my.sharepoint.com/:b:/p/pmvanderblonk/Eehx85n5X3JAo4kicBko0DsBl60PGeMc-aSnW21BUmE9uA?e=wZasFB`
  },
  {
    id: 'k3',
    naam: 'Examenformulier K3',
    url: `https://epiaruba-my.sharepoint.com/:b:/p/pmvanderblonk/EXsdYqcLiCBButlxe0DyVK4B8FtwYPgg7psb4Ws8xxX5ag?e=e7wysQ`
  },
  {
    id: 'p2-k1',
    naam: 'Examenformulier P2-K1',
    url: `https://epiaruba-my.sharepoint.com/:b:/p/pmvanderblonk/EeM2uCt1tKRKuqG7I55mjqoBPdoQgrK5bfwvbeWR2-gmFg?e=WPCYGR`
  },
  {
    id: 'p2-k2',
    naam: 'Examenformulier P2-K2',
    url: `https://drive.google.com/file/d/1UxnUuSgd89W22zh_YWIwT_65PYYXY7MO/view?pli=1`
  },
  {
    id: 'onderlegger-niveau-4',
    naam: 'Onderlegger Niveau 4',
    url: `https://epiaruba-my.sharepoint.com/:b:/r/personal/pmvanderblonk_epiaruba_com/Documents/Documents/EPI/Organisatie/Examen%20ICT/Correctiemodel%20N4%20-%20onderleggers.pdf?csf=1&web=1&e=16ceOX`,
    restricted: true,
  },
  {
    id: 'onderlegger-niveau-3',
    naam: 'Onderlegger Niveau 3',
    url: `https://epiaruba-my.sharepoint.com/:b:/r/personal/pmvanderblonk_epiaruba_com/Documents/Documents/EPI/Organisatie/Examen%20ICT/Correctiemodel%20N3%20-%20onderleggers.pdf?csf=1&web=1&e=QMbE6A`,
    restricted: true,
  }
];
