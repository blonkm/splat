import type { Student, Kerntaak, Beoordeling } from './types';

export const mockKerntaken: Kerntaak[] = [
  {
    id: 'kt1',
    naam: 'B1-K1: Voert taken rondom de centrale vastlegging uit',
    werkprocessen: [
      {
        id: 'wp1-1',
        naam: 'B1-K1-W1: Verzamelt en verwerkt gegevens',
        criteria: [
          { id: 'c1-1-1', omschrijving: 'Hanteert de geldende procedures en protocollen.' },
          { id: 'c1-1-2', omschrijving: 'Controleert de juistheid, volledigheid en tijdigheid van de gegevens.' },
          { id: 'c1-1-3', omschrijving: 'Verwerkt de gegevens in de administratie.' },
          { id: 'c1-1-4', omschrijving: 'Meldt afwijkingen aan de juiste persoon/instantie.' },
        ],
      },
      {
        id: 'wp1-2',
        naam: 'B1-K1-W2: Maakt overzichten en bestanden',
        criteria: [
          { id: 'c1-2-1', omschrijving: 'Stelt in overleg vast welke gegevens nodig zijn.' },
          { id: 'c1-2-2', omschrijving: 'Exporteert gegevens uit een of meer bestanden.' },
          { id: 'c1-2-3', omschrijving: 'Presenteert gegevens in een (standaard)overzicht.' },
        ],
      },
    ],
  },
  {
    id: 'kt2',
    naam: 'B1-K2: Voert taken rondom de goederen- en dienstenstroom uit',
    werkprocessen: [
      {
        id: 'wp2-1',
        naam: 'B1-K2-W1: Verwerkt inkooporders',
        criteria: [
          { id: 'c2-1-1', omschrijving: 'Verzamelt en controleert gegevens voor de inkooporder.' },
          { id: 'c2-1-2', omschrijving: 'Maakt een inkooporder aan.' },
          { id: 'c2-1-3', omschrijving: 'Bewaakt de voortgang van de inkooporder.' },
        ],
      },
      {
        id: 'wp2-2',
        naam: 'B1-K2-W2: Verwerkt verkooporders',
        criteria: [
          { id: 'c2-2-1', omschrijving: 'Verzamelt en controleert gegevens voor de verkooporder.' },
          { id: 'c2-2-2', omschrijving: 'Maakt een verkooporder aan.' },
          { id: 'c2-2-3', omschrijving: 'Bewaakt de voortgang van de verkooporder.' },
        ],
      },
    ],
  },
];

export const mockStudenten: Student[] = [
  { id: 's1', naam: 'Anna de Vries', email: 'anna.devries@example.com' },
  { id: 's2', naam: 'Bas van den Berg', email: 'bas.vandenberg@example.com' },
  { id: 's3', naam: 'Carla Jansen', email: 'carla.jansen@example.com' },
  { id: 's4', naam: 'David Smit', email: 'david.smit@example.com' },
  { id: 's5', naam: 'Eva Bakker', email: 'eva.bakker@example.com' },
];

export const mockBeoordelingen: Beoordeling[] = [
  {
    id: 'b1',
    studentId: 's1',
    werkprocesId: 'wp1-1',
    scores: { 'c1-1-1': 3, 'c1-1-2': 2, 'c1-1-3': 3, 'c1-1-4': 2 },
    totaalScore: 10,
    maxScore: 12,
    eindcijfer: 8.5,
    datum: '2023-05-10',
  },
  {
    id: 'b2',
    studentId: 's2',
    werkprocesId: 'wp1-1',
    scores: { 'c1-1-1': 1, 'c1-1-2': 2, 'c1-1-3': 1, 'c1-1-4': 1 },
    totaalScore: 5,
    maxScore: 12,
    eindcijfer: 4.8,
    datum: '2023-05-11',
  },
  {
    id: 'b3',
    studentId: 's1',
    werkprocesId: 'wp1-2',
    scores: { 'c1-2-1': 3, 'c1-2-2': 3, 'c1-2-3': 2 },
    totaalScore: 8,
    maxScore: 9,
    eindcijfer: 9.0,
    datum: '2023-05-12',
  },
  {
    id: 'b4',
    studentId: 's3',
    werkprocesId: 'wp2-1',
    scores: { 'c2-1-1': 2, 'c2-1-2': 2, 'c2-1-3': 3 },
    totaalScore: 7,
    maxScore: 9,
    eindcijfer: 8.0,
    datum: '2023-05-15',
  },
    {
    id: 'b5',
    studentId: 's4',
    werkprocesId: 'wp2-2',
    scores: { 'c2-2-1': 2, 'c2-2-2': 1, 'c2-2-3': 2 },
    totaalScore: 5,
    maxScore: 9,
    eindcijfer: 6.0,
    datum: '2023-05-18',
  },
    {
    id: 'b6',
    studentId: 's5',
    werkprocesId: 'wp1-1',
    scores: { 'c1-1-1': 3, 'c1-1-2': 3, 'c1-1-3': 3, 'c1-1-4': 3 },
    totaalScore: 12,
    maxScore: 12,
    eindcijfer: 10.0,
    datum: '2023-05-20',
  },
];
