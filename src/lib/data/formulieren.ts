
import type { Formulier } from '../types';

const BUCKET_URL = 'https://storage.cloud.google.com/examen-epi/formulieren';

export const mockFormulieren: Formulier[] = [
  {
    id: 'k1',
    naam: 'Examenformulier K1',
    url: `${BUCKET_URL}/K1.pdf`
  },
  {
    id: 'k2',
    naam: 'Examenformulier K2',
    url: `${BUCKET_URL}/K2.pdf`
  },
  {
    id: 'k3',
    naam: 'Examenformulier K3',
    url: `${BUCKET_URL}/K3.pdf`
  },
  {
    id: 'p2-k1',
    naam: 'Examenformulier P2-K1',
    url: `${BUCKET_URL}/P2-K1.pdf`
  },
  {
    id: 'p2-k2',
    naam: 'Examenformulier P2-K2',
    url: `${BUCKET_URL}/P2-K2.pdf`
  },
  {
    id: 'onderlegger-niveau-4',
    naam: 'Onderlegger Niveau 4',
    url: `${BUCKET_URL}/Onderlegger_Niveau_4.pdf`,
    restricted: true,
  },
  {
    id: 'onderlegger-niveau-3',
    naam: 'Onderlegger Niveau 3',
    url: `${BUCKET_URL}/Onderlegger_Niveau_3.pdf`,
    restricted: true,
  }
];
