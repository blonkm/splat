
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
    id: 'onderlegger-deel-a',
    naam: 'Onderlegger Deel A',
    url: `${BUCKET_URL}/Onderlegger_deel_A.pdf`,
    restricted: true,
  },
  {
    id: 'onderlegger-deel-b',
    naam: 'Onderlegger Deel B',
    url: `${BUCKET_URL}/Onderlegger_deel_B.pdf`,
    restricted: true,
  }
];
