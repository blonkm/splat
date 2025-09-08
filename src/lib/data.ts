import type { Student, Kerntaak, Beoordeling } from './types';

export const mockKerntaken: Kerntaak[] = [
  {
    id: 'K1',
    naam: 'Kerntaak K1',
    werkprocessen: [
      {
        id: 'K1-W1',
        naam: 'melding',
        criteria: [
          { id: 'K1-W1-C1', omschrijving: 'Communicatie' },
          { id: 'K1-W1-C2', omschrijving: 'Melding Afhandelen' },
          { id: 'K1-W1-C3', omschrijving: 'Documenteren' },
          { id: 'K1-W1-C4', omschrijving: 'Registratie' },
          { id: 'K1-W1-C5', omschrijving: 'Technische Kennis' },
          { id: 'K1-W1-C6', omschrijving: 'Meldingen Oplossen' },
        ],
      },
      {
        id: 'K1-W2',
        naam: 'instructie',
        criteria: [
          { id: 'K1-W2-C1', omschrijving: 'Beknopt' },
          { id: 'K1-W2-C2', omschrijving: 'Helder' },
          { id: 'K1-W2-C3', omschrijving: 'Doelgroep' },
          { id: 'K1-W2-C4', omschrijving: 'Correct' },
        ],
      },
      {
        id: 'K1-W3',
        naam: 'device',
        criteria: [
          { id: 'K1-W3-C1', omschrijving: 'Device' },
          { id: 'K1-W3-C2', omschrijving: 'Test' },
          { id: 'K1-W3-C3', omschrijving: 'Beveiliging' },
          { id: 'K1-W3-C4', omschrijving: 'Documentatie' },
        ],
      },
    ],
  },
  {
    id: 'K2',
    naam: 'Kerntaak K2',
    werkprocessen: [
      {
        id: 'K2-W1',
        naam: 'installeert',
        criteria: [
          { id: 'K2-W1-C1', omschrijving: 'Installeren' },
          { id: 'K2-W1-C2', omschrijving: 'Configureren' },
          { id: 'K2-W1-C3', omschrijving: 'Testen' },
        ],
      },
      {
        id: 'K2-W2',
        naam: 'beheert',
        criteria: [
          { id: 'K2-W2-C1', omschrijving: 'Tools' },
          { id: 'K2-W2-C2', omschrijving: 'Beheer' },
          { id: 'K2-W2-C3', omschrijving: 'Advies' },
        ],
      },
    ],
  },
  {
    id: 'K3',
    naam: 'Kerntaak K3',
    werkprocessen: [
      {
        id: 'K3-W1',
        naam: 'adviseert',
        criteria: [
          { id: 'K3-W1-C1', omschrijving: 'Adviseren' },
          { id: 'K3-W1-C2', omschrijving: 'Installeren' },
          { id: 'K3-W1-C3', omschrijving: 'Configureren' },
          { id: 'K3-W1-C4', omschrijving: 'Testen' },
        ],
      },
      {
        id: 'K3-W2',
        naam: 'onderhoudt',
        criteria: [
          { id: 'K3-W2-C1', omschrijving: 'Performance' },
          { id: 'K3-W2-C2', omschrijving: 'Security' },
          { id: 'K3-W2-C3', omschrijving: 'Beheer' },
          { id: 'K3-W2-C4', omschrijving: 'Wijzigingen' },
          { id: 'K3-W2-C5', omschrijving: 'Doumenteren' },
        ],
      },
    ],
  },
  {
    id: 'P2-K1',
    naam: 'Kerntaak P2-K1',
    werkprocessen: [
      {
        id: 'P2-K1-W1',
        naam: 'ontwerpt',
        criteria: [
          { id: 'P2-K1-W1-C1', omschrijving: 'Beginsituatie' },
          { id: 'P2-K1-W1-C2', omschrijving: 'Ontwerp' },
          { id: 'P2-K1-W1-C3', omschrijving: 'Communicatie' },
        ],
      },
      {
        id: 'P2-K1-W2',
        naam: 'automatiseert',
        criteria: [
          { id: 'P2-K1-W2-C1', omschrijving: 'Processen' },
          { id: 'P2-K1-W2-C2', omschrijving: 'Relaties' },
          { id: 'P2-K1-W2-C3', omschrijving: 'Code' },
          { id: 'P2-K1-W2-C4', omschrijving: 'Concepten' },
          { id: 'P2-K1-W2-C5', omschrijving: 'Documenteren' },
        ],
      },
      {
        id: 'P2-K1-W3',
        naam: 'database',
        criteria: [
          { id: 'P2-K1-W3-C1', omschrijving: 'Autorisatie' },
          { id: 'P2-K1-W3-C2', omschrijving: 'Eenvoudig' },
          { id: 'P2-K1-W3-C3', omschrijving: 'Complex' },
          { id: 'P2-K1-W3-C4', omschrijving: 'Aanpassen' },
        ],
      },
    ],
  },
  {
    id: 'P2-K2',
    naam: 'Kerntaak P2-K2',
    werkprocessen: [
      {
        id: 'P2-K2-W1',
        naam: 'advies',
        criteria: [
          { id: 'P2-K2-W1-C1', omschrijving: 'Tools' },
          { id: 'P2-K2-W1-C2', omschrijving: 'Communicatie' },
          { id: 'P2-K2-W1-C3', omschrijving: 'Analyse' },
          { id: 'P2-K2-W1-C4', omschrijving: 'Advies' },
        ],
      },
      {
        id: 'P2-K2-W2',
        naam: 'incident',
        criteria: [
          { id: 'P2-K2-W2-C1', omschrijving: 'Incidenten' },
          { id: 'P2-K2-W2-C2', omschrijving: 'Oplossingen' },
          { id: 'P2-K2-W2-C3', omschrijving: 'AVG' },
          { id: 'P2-K2-W2-C4', omschrijving: 'Logboek' },
          { id: 'P2-K2-W2-C5', omschrijving: 'Informeren' },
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
    werkprocesId: 'K1-W1',
    scores: { 'K1-W1-C1': 3, 'K1-W1-C2': 2, 'K1-W1-C3': 3, 'K1-W1-C4': 2 },
    totaalScore: 10,
    maxScore: 18,
    eindcijfer: 6.0,
    datum: '2023-05-10',
  },
  {
    id: 'b2',
    studentId: 's2',
    werkprocesId: 'K1-W1',
    scores: { 'K1-W1-C1': 1, 'K1-W1-C2': 2, 'K1-W1-C3': 1, 'K1-W1-C4': 1 },
    totaalScore: 5,
    maxScore: 18,
    eindcijfer: 3.5,
    datum: '2023-05-11',
  },
  {
    id: 'b3',
    studentId: 's1',
    werkprocesId: 'K1-W2',
    scores: { 'K1-W2-C1': 3, 'K1-W2-C2': 3, 'K1-W2-C3': 2 },
    totaalScore: 8,
    maxScore: 12,
    eindcijfer: 7.0,
    datum: '2023-05-12',
  },
  {
    id: 'b4',
    studentId: 's3',
    werkprocesId: 'K2-W1',
    scores: { 'K2-W1-C1': 2, 'K2-W1-C2': 2, 'K2-W1-C3': 3 },
    totaalScore: 7,
    maxScore: 9,
    eindcijfer: 8.0,
    datum: '2023-05-15',
  },
    {
    id: 'b5',
    studentId: 's4',
    werkprocesId: 'K2-W2',
    scores: { 'K2-W2-C1': 2, 'K2-W2-C2': 1, 'K2-W2-C3': 2 },
    totaalScore: 5,
    maxScore: 9,
    eindcijfer: 6.0,
    datum: '2023-05-18',
  },
    {
    id: 'b6',
    studentId: 's5',
    werkprocesId: 'K1-W1',
    scores: { 'K1-W1-C1': 3, 'K1-W1-C2': 3, 'K1-W1-C3': 3, 'K1-W1-C4': 3 },
    totaalScore: 12,
    maxScore: 18,
    eindcijfer: 7.0,
    datum: '2023-05-20',
  },
];
