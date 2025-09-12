
import type { Kerntaak } from '../types';

export const mockKerntaken: Kerntaak[] = [
  {
    id: 'K1',
    naam: 'Kerntaak K1',
    werkprocessen: [
      {
        id: 'K1-W1',
        naam: 'melding',
        beoordelaars: ['dviolenus', 'rpieters'],
        criteria: [
          { id: 'K1-W1-C1', omschrijving: 'Communicatie', uitleg: 'De communicatie is duidelijk, klantvriendelijk of afgestemd op de melder.' },
          { id: 'K1-W1-C2', omschrijving: 'Melding Afhandelen', uitleg: 'De meldingen worden afgehandeld conform interne bedrijfsafspraken en/of SLA.' },
          { id: 'K1-W1-C3', omschrijving: 'Documenteren', uitleg: 'De meldingen worden gedocumenteerd conform interne bedrijfsafspraken en/of SLA.' },
          { id: 'K1-W1-C4', omschrijving: 'Registratie', uitleg: 'De meldingen zijn voorzien van een juiste registratie, zoals gegevens aanmelder, categorie, prioritering, tijdsindicatie.' },
          { id: 'K1-W1-C5', omschrijving: 'Technische Kennis', uitleg: 'De kandidaat toont technische kennis bij het afhandelen van de meldingen.' },
          { id: 'K1-W1-C6', omschrijving: 'Meldingen Oplossen', uitleg: 'De op te lossen incidenten/verstoringen zijn juist opgelost en de werking van de oplossing is niet vastgesteld/getest.' },
        ],
      },
      {
        id: 'K1-W2',
        naam: 'instructie',
        beoordelaars: ['rpoulina', 'ageerman'],
        criteria: [
          { id: 'K1-W2-C1', omschrijving: 'Beknopt', uitleg: 'De instructies zijn praktisch, logisch gestructureerd of beknopt.' },
          { id: 'K1-W2-C2', omschrijving: 'Helder', uitleg: 'De instructies zijn begrijpelijk of overzichtelijk.' },
          { id: 'K1-W2-C3', omschrijving: 'Doelgroep', uitleg: 'De vorm van communiceren is klantvriendelijk of afgestemd op de situatie en de gebruiker.' },
          { id: 'K1-W2-C4', omschrijving: 'Correct', uitleg: 'De instructies zijn technisch correct.' },
        ],
      },
      {
        id: 'K1-W3',
        naam: 'device',
        beoordelaars: ['crelgin', 'smartinus'],
        criteria: [
          { id: 'K1-W3-C1', omschrijving: 'Device', uitleg: '(Een) gebruikersdevice(s) is/zijn conform opdracht geïnstalleerd en geconfigureerd.' },
          { id: 'K1-W3-C2', omschrijving: 'Test', uitleg: 'De kandidaat werkt en test gebruikersdevice(s) volgens bedrijfsafspraken.' },
          { id: 'K1-W3-C3', omschrijving: 'Beveiliging', uitleg: 'De kandidaat heeft rekening gehouden met beveiliging van de informatievoorziening (privacy, gebruikersrechten, licentiebeheer).' },
          { id: 'K1-W3-C4', omschrijving: 'Documentatie', uitleg: 'De uitgevoerde werkzaamheden zijn volledig, correct of duidelijk gedocumenteerd in een daarvoor bestemd registratiesysteem.' },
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
        beoordelaars: ['mvanderblonk', 'dviolenus'],
        criteria: [
          { id: 'K2-W1-C1', omschrijving: 'Installeren', uitleg: 'Infrastructuurdevices zijn conform opdracht geïnstalleerd.' },
          { id: 'K2-W1-C2', omschrijving: 'Configureren', uitleg: 'Infrastructuurdevices zijn conform opdracht geconfigureerd.' },
          { id: 'K2-W1-C3', omschrijving: 'Testen', uitleg: 'De werking van de infrastructuurdevices is getest. Eventuele fouten zijn gelokaliseerd en op passende wijze afgehandeld.' },
        ],
      },
      {
        id: 'K2-W2',
        naam: 'beheert',
        beoordelaars: ['mvanderblonk', 'crelgin'],
        criteria: [
          { id: 'K2-W2-C1', omschrijving: 'Tools', uitleg: 'De juiste tools zijn correct gebruikt.' },
          { id: 'K2-W2-C2', omschrijving: 'Beheer', uitleg: 'De beheerwerkzaamheden zijn conform opdracht uitgevoerd.' },
          { id: 'K2-W2-C3', omschrijving: 'Advies', uitleg: 'De onderdelen van het netwerk/de infrastructuur voldoen aan de gestelde onderhouds- en veiligheidseisen of er is advies uitgebracht over verbeteringen.' },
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
          { id: 'K3-W1-C1', omschrijving: 'Adviseren', uitleg: 'De kandidaat geeft een passend advies.' },
          { id: 'K3-W1-C2', omschrijving: 'Installeren', uitleg: 'De gevraagde toepassing(en) zijn werkend geïnstalleerd.' },
          { id: 'K3-W1-C3', omschrijving: 'Configureren', uitleg: 'De gevraagde instellingen zijn werkend geconfigureerd.' },
          { id: 'K3-W1-C4', omschrijving: 'Testen', uitleg: 'De installatie en de instellingen zijn getest en eventuele fouten zijn gelokaliseerd en op passende wijze afgehandeld/gedocumenteerd.' },
        ],
      },
      {
        id: 'K3-W2',
        naam: 'onderhoudt',
        criteria: [
          { id: 'K3-W2-C1', omschrijving: 'Performance', uitleg: 'De performance is correct gecontroleerd.' },
          { id: 'K3-W2-C2', omschrijving: 'Security', uitleg: 'De security is correct gecontroleerd.' },
          { id: 'K3-W2-C3', omschrijving: 'Beheer', uitleg: 'De beheerwerkzaamheden zijn conform opdracht uitgevoerd.' },
          { id: 'K3-W2-C4', omschrijving: 'Wijzigingen', uitleg: 'De wijzigingen aan de configuratie zijn conform procedures/richtlijnen aangebracht.' },
          { id: 'K3-W2-C5', omschrijving: 'Doumenteren', uitleg: 'De wijzigingen zijn correct gedocumenteerd.' },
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
          { id: 'P2-K1-W1-C1', omschrijving: 'Beginsituatie', uitleg: 'De relevante eisen en wensen zijn beschreven.' },
          { id: 'P2-K1-W1-C2', omschrijving: 'Ontwerp', uitleg: 'Het ontwerp voldoet aan de eisen en wensen van de opdrachtgever.' },
          { id: 'P2-K1-W1-C3', omschrijving: 'Communicatie', uitleg: 'Het ontwerp en de toelichting van de gemaakte keuzes zijn op begrijpelijke (functionele) wijze gecommuniceerd met de opdrachtgever.' },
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
