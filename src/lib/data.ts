
import type { Student, Kerntaak, Beoordeling, Beoordelaar } from './types';

export const mockKerntaken: Kerntaak[] = [
  {
    id: 'K1',
    naam: 'Kerntaak K1',
    werkprocessen: [
      {
        id: 'K1-W1',
        naam: 'melding',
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
        criteria: [
          { id: 'K2-W1-C1', omschrijving: 'Installeren', uitleg: 'Infrastructuurdevices zijn conform opdracht geïnstalleerd.' },
          { id: 'K2-W1-C2', omschrijving: 'Configureren', uitleg: 'Infrastructuurdevices zijn conform opdracht geconfigureerd.' },
          { id: 'K2-W1-C3', omschrijving: 'Testen', uitleg: 'De werking van de infrastructuurdevices is getest. Eventuele fouten zijn gelokaliseerd en op passende wijze afgehandeld.' },
        ],
      },
      {
        id: 'K2-W2',
        naam: 'beheert',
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

export const mockStudenten: Student[] = [
    { id: 'T22-0001', naam: 'Wu, Jason Huan Hou', email: 'T22-0001@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0004', naam: 'Colina Tromp, Joendel José', email: 'T22-0004@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0006', naam: 'Gerling, Jake Anthony', email: 'T22-0006@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0016', naam: 'Geerman, Kelvin Mikhail', email: 'T22-0016@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0020', naam: 'Badal, Shivam Vijay Hans', email: 'T22-0020@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0021', naam: 'Fuentes, Cedrick Shawn', email: 'T22-0021@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0038', naam: 'Koolman, Dwayne Anthony', email: 'T22-0038@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0042', naam: 'Regalis, Jaron Daniël', email: 'T22-0042@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0047', naam: 'Daly, Terentius Andrew', email: 'T22-0047@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0071', naam: 'Robles De Medina, Denzel Raphaël', email: 'T22-0071@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0073', naam: 'Farro, Brandon Gion', email: 'T22-0073@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0075', naam: 'Tenorio Aguilar, Diana Carolina', email: 'T22-0075@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0081', naam: 'Geerman, Jael Aristyd', email: 'T22-0081@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0083', naam: 'James, Jeremiah John', email: 'T22-0083@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0124', naam: 'De Cuba, Derwin Denilson Victor', email: 'T22-0124@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0145', naam: 'Nicolaas, Hayley Dara Vi', email: 'T22-0145@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0156', naam: 'Kock, Jayden Jave Jerremy', email: 'T22-0156@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0157', naam: 'Yarzagaray , Luis Alejandro', email: 'T22-0157@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0176', naam: 'Kock, Andrey Christian Jordan', email: 'T22-0176@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0184', naam: 'Ospina Torres, John Erik', email: 'T22-0184@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0185', naam: 'Van Cooten, Jared Dominic Antonio', email: 'T22-0185@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0136', naam: 'Kock, Kyan Curtis', email: 'T22-0136@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0195', naam: 'Felix, Rylan Vanrick', email: 'T22-0195@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0159', naam: 'Wu, Kuan Ming', email: 'T22-0159@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0199', naam: 'Rabang, Sanjee Jhaell', email: 'T22-0199@my.epiaruba.com', klas: 'AIT-3A' },
    { id: 'T22-0002', naam: 'Maduro, Ethiën Luwshjen Alexander', email: 'T22-0002@my.epiaruba.com', klas: 'EIT-3A' },
    { id: 'T22-0009', naam: 'Wernet, Timothé Mathieu', email: 'T22-0009@my.epiaruba.com', klas: 'EIT-3A' },
    { id: 'T22-0012', naam: 'Florencio, Kevin Patrick', email: 'T22-0012@my.epiaruba.com', klas: 'EIT-3A' },
    { id: 'T22-0091', naam: 'Diaz, Joël Jacinto', email: 'T22-0091@my.epiaruba.com', klas: 'EIT-3A' },
    { id: 'T22-0111', naam: 'Rampersaud, Dyllan Kendall', email: 'T22-0111@my.epiaruba.com', klas: 'EIT-3A' },
    { id: 'T22-0115', naam: 'Jansen, Gabrielangelo Justin', email: 'T22-0115@my.epiaruba.com', klas: 'EIT-3A' },
    { id: 'T22-0121', naam: 'Poke, Hata Rogean', email: 'T22-0121@my.epiaruba.com', klas: 'EIT-3A' },
    { id: 'T22-0140', naam: 'Navarro Valbuena, Emerson Anthony', email: 'T22-0140@my.epiaruba.com', klas: 'EIT-3A' },
];

export const mockBeoordelaars: Beoordelaar[] = [
    { id: 'dviolenus', naam: 'Deanira Violenus', organisatie: 'EPI', email: 'dviolenus@epiaruba.com', rol: 'docent' },
    { id: 'crelgin', naam: 'Clyde Elgin', organisatie: 'EPI', email: 'crelgin@epiaruba.com', rol: 'docent' },
    { id: 'rpoulina', naam: 'Roderic Poulina', organisatie: 'EPI', email: 'radpoulina@epiaruba.com', rol: 'docent' },
    { id: 'mvanderblonk', naam: 'Michiel van der Blonk', organisatie: 'EPI', email: 'pmvanderblonk@epiaruba.com', rol: 'examenfunctionaris' },
    { id: 'jgeorge', naam: 'Jainayro George', organisatie: 'EPI', email: 'jggeorge@epiaruba.com', rol: 'docent' },
    { id: 'rpieters', naam: 'Robert Pieters', organisatie: 'EPI', email: 'rrpieters@epiaruba.com', rol: 'docent' },
    { id: 'ageerman', naam: 'Anna-Marila Geerman', organisatie: 'EPI', email: 'amgeerman@epiaruba.com', rol: 'docent' },
    { id: 'smartinus', naam: 'Soraima Martinus', organisatie: 'EPI', email: 'sxmartinus@epiaruba.com', rol: 'docent' },
];

const herkansingenData = `Kerntaak,Werkproces,Beoordelaar,Nummer,Email,Achternaam,Voornaam,Klas,Criterium,Beoordeling
K1,W1,Corr1,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Communicatie,2
K1,W1,Corr1,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Melding Afhandelen,2
K1,W1,Corr1,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Documenteren,1
K1,W1,Corr1,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Registratie,1
K1,W1,Corr1,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Technische Kennis,2
K1,W1,Corr1,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Meldingen Oplossen,3
K1,W1,Corr1,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Communicatie,2
K1,W1,Corr1,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Melding Afhandelen,2
K1,W1,Corr1,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Documenteren,2
K1,W1,Corr1,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Registratie,1
K1,W1,Corr1,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Technische Kennis,2
K1,W1,Corr1,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Meldingen Oplossen,3
K1,W1,Corr2,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Communicatie,3
K1,W1,Corr2,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Melding Afhandelen,2
K1,W1,Corr2,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Documenteren,1
K1,W1,Corr2,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Registratie,1
K1,W1,Corr2,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Technische Kennis,2
K1,W1,Corr2,T22-0124,T22-0124@my.epiaruba.com,De Cuba,Derwin Denilson Victor,AIT-3A,Meldingen Oplossen,2
K1,W1,Corr2,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Communicatie,2
K1,W1,Corr2,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Melding Afhandelen,2
K1,W1,Corr2,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Documenteren,2
K1,W1,Corr2,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Registratie,1
K1,W1,Corr2,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Technische Kennis,2
K1,W1,Corr2,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Meldingen Oplossen,1
K1,W2,Corr1,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Beknopt,3
K1,W2,Corr1,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Helder,3
K1,W2,Corr1,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Doelgroep,2
K1,W2,Corr1,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Correct,1
K1,W2,Corr1,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Beknopt,3
K1,W2,Corr1,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Helder,3
K1,W2,Corr1,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Doelgroep,3
K1,W2,Corr1,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Correct,1
K1,W2,Corr1,T22-0176,T22-0176@my.epiaruba.com,Kock,Andrey Christian Jordan,AIT-3A,Beknopt,0
K1,W2,Corr1,T22-0176,T22-0176@my.epiaruba.com,Kock,Andrey Christian Jordan,AIT-3A,Helder,0
K1,W2,Corr1,T22-0176,T22-0176@my.epiaruba.com,Kock,Andrey Christian Jordan,AIT-3A,Doelgroep,0
K1,W2,Corr1,T22-0176,T22-0176@my.epiaruba.com,Kock,Andrey Christian Jordan,AIT-3A,Correct,0
K1,W2,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Beknopt,2
K1,W2,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Helder,3
K1,W2,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Doelgroep,3
K1,W2,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Correct,3
K1,W2,Corr2,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Beknopt,2
K1,W2,Corr2,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Helder,1
K1,W2,Corr2,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Doelgroep,2
K1,W2,Corr2,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Correct,2
K1,W2,Corr2,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Beknopt,3
K1,W2,Corr2,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Helder,3
K1,W2,Corr2,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Doelgroep,3
K1,W2,Corr2,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Correct,2
K1,W2,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Beknopt,1
K1,W2,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Helder,2
K1,W2,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Doelgroep,1
K1,W2,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Correct,2
K1,W3,Corr1,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Device,2
K1,W3,Corr1,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Test,3
K1,W3,Corr1,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Beveiliging,2
K1,W3,Corr1,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Documentatie,2
K1,W3,Corr1,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Device,1
K1,W3,Corr1,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Test,2
K1,W3,Corr1,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Beveiliging,2
K1,W3,Corr1,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Documentatie,2
K1,W3,Corr2,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Device,3
K1,W3,Corr2,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Test,2
K1,W3,Corr2,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Beveiliging,3
K1,W3,Corr2,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Documentatie,2
K1,W3,Corr2,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Device,3
K1,W3,Corr2,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Test,0
K1,W3,Corr2,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Beveiliging,2
K1,W3,Corr2,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Documentatie,1
K2,W1,Corr1,T22-0006,T22-0006@my.epiaruba.com,Gerling,Jake Anthony,AIT-3A,Installeren,3
K2,W1,Corr1,T22-0006,T22-0006@my.epiaruba.com,Gerling,Jake Anthony,AIT-3A,Configureren,1
K2,W1,Corr1,T22-0006,T22-0006@my.epiaruba.com,Gerling,Jake Anthony,AIT-3A,Testen,1
K2,W1,Corr1,T22-0136,T22-0136@my.epiaruba.com,Kock,Kyan Curtis,AIT-3A,Installeren,3
K2,W1,Corr1,T22-0136,T22-0136@my.epiaruba.com,Kock,Kyan Curtis,AIT-3A,Configureren,2
K2,W1,Corr1,T22-0136,T22-0136@my.epiaruba.com,Kock,Kyan Curtis,AIT-3A,Testen,1
K2,W1,Corr1,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Installeren,3
K2,W1,Corr1,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Configureren,2
K2,W1,Corr1,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Testen,0
K2,W1,Corr1,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Installeren,3
K2,W1,Corr1,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Configureren,2
K2,W1,Corr1,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Testen,1
K2,W1,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Installeren,3
K2,W1,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Configureren,2
K2,W1,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Testen,1
K2,W1,Corr1,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Installeren,2
K2,W1,Corr1,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Configureren,2
K2,W1,Corr1,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Testen,2
K2,W1,Corr1,T22-0115,T22-0115@my.epiaruba.com,Jansen,Gabrielangelo Justin,EIT-3A,Installeren,3
K2,W1,Corr1,T22-0115,T22-0115@my.epiaruba.com,Jansen,Gabrielangelo Justin,EIT-3A,Configureren,3
K2,W1,Corr1,T22-0115,T22-0115@my.epiaruba.com,Jansen,Gabrielangelo Justin,EIT-3A,Testen,2
K2,W1,Corr2,T22-0006,T22-0006@my.epiaruba.com,Gerling,Jake Anthony,AIT-3A,Installeren,3
K2,W1,Corr2,T22-0006,T22-0006@my.epiaruba.com,Gerling,Jake Anthony,AIT-3A,Configureren,1
K2,W1,Corr2,T22-0006,T22-0006@my.epiaruba.com,Gerling,Jake Anthony,AIT-3A,Testen,1
K2,W1,Corr2,T22-0136,T22-0136@my.epiaruba.com,Kock,Kyan Curtis,AIT-3A,Installeren,3
K2,W1,Corr2,T22-0136,T22-0136@my.epiaruba.com,Kock,Kyan Curtis,AIT-3A,Configureren,2
K2,W1,Corr2,T22-0136,T22-0136@my.epiaruba.com,Kock,Kyan Curtis,AIT-3A,Testen,1
K2,W1,Corr2,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Installeren,3
K2,W1,Corr2,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Configureren,2
K2,W1,Corr2,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Testen,0
K2,W1,Corr2,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Installeren,3
K2,W1,Corr2,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Configureren,2
K2,W1,Corr2,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Testen,1
K2,W1,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Installeren,3
K2,W1,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Configureren,2
K2,W1,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Testen,1
K2,W1,Corr2,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Installeren,2
K2,W1,Corr2,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Configureren,2
K2,W1,Corr2,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Testen,2
K2,W1,Corr2,T22-0115,T22-0115@my.epiaruba.com,Jansen,Gabrielangelo Justin,EIT-3A,Installeren,3
K2,W1,Corr2,T22-0115,T22-0115@my.epiaruba.com,Jansen,Gabrielangelo Justin,EIT-3A,Configureren,3
K2,W1,Corr2,T22-0115,T22-0115@my.epiaruba.com,Jansen,Gabrielangelo Justin,EIT-3A,Testen,2
K2,W2,Corr1,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Tools,2
K2,W2,Corr1,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Beheer,2
K2,W2,Corr1,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Advies,1
K2,W2,Corr1,T22-0073,T22-0073@my.epiaruba.com,Farro,Brandon Gion,AIT-3A,Tools,2
K2,W2,Corr1,T22-0073,T22-0073@my.epiaruba.com,Farro,Brandon Gion,AIT-3A,Beheer,2
K2,W2,Corr1,T22-0073,T22-0073@my.epiaruba.com,Farro,Brandon Gion,AIT-3A,Advies,2
K2,W2,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Tools,2
K2,W2,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Beheer,3
K2,W2,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Advies,0
K2,W2,Corr1,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Tools,2
K2,W2,Corr1,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Beheer,2
K2,W2,Corr1,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Advies,1
K2,W2,Corr1,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Tools,2
K2,W2,Corr1,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Beheer,3
K2,W2,Corr1,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Advies,1
K2,W2,Corr1,T22-0199,T22-0199@my.epiaruba.com,Rabang,Sanjee Jhaell,AIT-3A,Tools,3
K2,W2,Corr1,T22-0199,T22-0199@my.epiaruba.com,Rabang,Sanjee Jhaell,AIT-3A,Beheer,2
K2,W2,Corr1,T22-0199,T22-0199@my.epiaruba.com,Rabang,Sanjee Jhaell,AIT-3A,Advies,0
K2,W2,Corr1,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Tools,2
K2,W2,Corr1,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Beheer,3
K2,W2,Corr1,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Advies,3
K2,W2,Corr1,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Tools,3
K2,W2,Corr1,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Beheer,2
K2,W2,Corr1,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Advies,2
K2,W2,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Tools,2
K2,W2,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Beheer,1
K2,W2,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Advies,0
K2,W2,Corr1,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Tools,1
K2,W2,Corr1,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Beheer,3
K2,W2,Corr1,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Advies,1
K2,W2,Corr1,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Tools,2
K2,W2,Corr1,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Beheer,3
K2,W2,Corr1,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Advies,3
K2,W2,Corr2,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Tools,2
K2,W2,Corr2,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Beheer,2
K2,W2,Corr2,T22-0047,T22-0047@my.epiaruba.com,Daly,Terentius Andrew,AIT-3A,Advies,0
K2,W2,Corr2,T22-0073,T22-0073@my.epiaruba.com,Farro,Brandon Gion,AIT-3A,Tools,2
K2,W2,Corr2,T22-0073,T22-0073@my.epiaruba.com,Farro,Brandon Gion,AIT-3A,Beheer,2
K2,W2,Corr2,T22-0073,T22-0073@my.epiaruba.com,Farro,Brandon Gion,AIT-3A,Advies,1
K2,W2,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Tools,2
K2,W2,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Beheer,3
K2,W2,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Advies,0
K2,W2,Corr2,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Tools,2
K2,W2,Corr2,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Beheer,2
K2,W2,Corr2,T22-0038,T22-0038@my.epiaruba.com,Koolman,Dwayne Anthony,AIT-3A,Advies,2
K2,W2,Corr2,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Tools,2
K2,W2,Corr2,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Beheer,3
K2,W2,Corr2,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Advies,1
K2,W2,Corr2,T22-0199,T22-0199@my.epiaruba.com,Rabang,Sanjee Jhaell,AIT-3A,Tools,3
K2,W2,Corr2,T22-0199,T22-0199@my.epiaruba.com,Rabang,Sanjee Jhaell,AIT-3A,Beheer,2
K2,W2,Corr2,T22-0199,T22-0199@my.epiaruba.com,Rabang,Sanjee Jhaell,AIT-3A,Advies,0
K2,W2,Corr2,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Tools,2
K2,W2,Corr2,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Beheer,3
K2,W2,Corr2,T22-0042,T22-0042@my.epiaruba.com,Regalis,Jaron Daniël,AIT-3A,Advies,3
K2,W2,Corr2,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Tools,3
K2,W2,Corr2,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Beheer,2
K2,W2,Corr2,T22-0075,T22-0075@my.epiaruba.com,Tenorio Aguilar,Diana Carolina,AIT-3A,Advies,1
K2,W2,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Tools,2
K2,W2,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Beheer,1
K2,W2,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Advies,0
K2,W2,Corr2,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Tools,1
K2,W2,Corr2,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Beheer,3
K2,W2,Corr2,T22-0012,T22-0012@my.epiaruba.com,Florencio,Kevin Patrick,EIT-3A,Advies,1
K2,W2,Corr2,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Tools,1
K2,W2,Corr2,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Beheer,3
K2,W2,Corr2,T22-0111,T22-0111@my.epiaruba.com,Rampersaud,Dyllan Kendall,EIT-3A,Advies,3
K3,W1,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Adviseren,3
K3,W1,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Installeren,3
K3,W1,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Configureren,3
K3,W1,Corr1,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Testen,3
K3,W1,Corr1,T22-0021,T22-0021@my.epiaruba.com,Fuentes,Cedrick Shawn,AIT-3A,Adviseren,0
K3,W1,Corr1,T22-0021,T22-0021@my.epiaruba.com,Fuentes,Cedrick Shawn,AIT-3A,Installeren,2
K3,W1,Corr1,T22-0021,T22-0021@my.epiaruba.com,Fuentes,Cedrick Shawn,AIT-3A,Configureren,3
K3,W1,Corr1,T22-0021,T22-0021@my.epiaruba.com,Fuentes,Cedrick Shawn,AIT-3A,Testen,3
K3,W1,Corr1,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Adviseren,2
K3,W1,Corr1,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Installeren,3
K3,W1,Corr1,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Configureren,3
K3,W1,Corr1,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Testen,3
K3,W1,Corr1,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Adviseren,1
K3,W1,Corr1,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Installeren,2
K3,W1,Corr1,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Configureren,2
K3,W1,Corr1,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Testen,2
K3,W1,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Adviseren,3
K3,W1,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Installeren,3
K3,W1,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Configureren,3
K3,W1,Corr2,T22-0195,T22-0195@my.epiaruba.com,Felix,Rylan Vanrick,AIT-3A,Testen,3
K3,W1,Corr2,T22-0021,T22-0021@my.epiaruba.com,Fuentes,Cedrick Shawn,AIT-3A,Adviseren,0
K3,W1,Corr2,T22-0021,T22-0021@my.epiaruba.com,Fuentes,Cedrick Shawn,AIT-3A,Installeren,2
K3,W1,Corr2,T22-0021,T22-0021@my.epiaruba.com,Fuentes,Cedrick Shawn,AIT-3A,Configureren,3
K3,W1,Corr2,T22-0021,T22-0021@my.epiaruba.com,Fuentes,Cedrick Shawn,AIT-3A,Testen,3
K3,W1,Corr2,T22-0081,T22-0081@my.epiaruba.com,Geerman,Jael Aristyd,AIT-3A,Adviseren,2
K3,W1,Corr2,T22-0081,T22-0081@my.epiaruba.com,Geerman,Jael Aristyd,AIT-3A,Installeren,3
K3,W1,Corr2,T22-0081,T22-0081@my.epiaruba.com,Geerman,Jael Aristyd,AIT-3A,Configureren,3
K3,W1,Corr2,T22-0081,T22-0081@my.epiaruba.com,Geerman,Jael Aristyd,AIT-3A,Testen,3
K3,W1,Corr2,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Adviseren,2
K3,W1,Corr2,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Installeren,3
K3,W1,Corr2,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Configureren,3
K3,W1,Corr2,T22-0184,T22-0184@my.epiaruba.com,Ospina Torres,John Erik,AIT-3A,Testen,3
K3,W1,Corr2,T22-0199,T22-0199@my.epiaruba.com,Rabang,Sanjee Jhaell,AIT-3A,Adviseren,2
K3,W1,Corr2,T22-0199,T22-0199@my.epiaruba.com,Rabang,Sanjee Jhaell,AIT-3A,Installeren,3
K3,W1,Corr2,T22-0199,T22-0199@my.epiaruba.com,Rabang,Sanjee Jhaell,AIT-3A,Configureren,3
K3,W1,Corr2,T22-0199,T22-0199@my.epiaruba.com,Rabang,Sanjee Jhaell,AIT-3A,Testen,3
K3,W1,Corr2,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Adviseren,1
K3,W1,Corr2,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Installeren,2
K3,W1,Corr2,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Configureren,2
K3,W1,Corr2,T22-0009,T22-0009@my.epiaruba.com,Wernet,Timothé Mathieu,EIT-3A,Testen,2
K3,W2,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Performance,2
K3,W2,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Security,2
K3,W2,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Beheer,1
K3,W2,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Wijzigingen,3
K3,W2,Corr1,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Doumenteren,2
K3,W2,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Performance,2
K3,W2,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Security,2
K3,W2,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Beheer,1
K3,W2,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Wijzigingen,3
K3,W2,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Doumenteren,2
`;

export let mockBeoordelingen: Beoordeling[] = [
  // Existing mock data can be prepended here if needed
];

// Helper function to find a criterion by name, case-insensitively
const findCriterion = (werkproces: any, criteriumName: string) => {
    return werkproces.criteria.find((c: any) => c.omschrijving.toLowerCase() === criteriumName.toLowerCase());
};

// Main parsing logic
const parseHerkansingen = () => {
    const rows = herkansingenData.trim().split('\n').slice(1);
    const assessments: { [key: string]: Beoordeling } = {};
    const beoordelaarMap: { [key: string]: string } = {
        'Corr1': 'dviolenus',
        'Corr2': 'crelgin',
    };

    rows.forEach((row, i) => {
        const [kerntaakId, werkprocesShortId, beoordelaarShort, studentId, email, , , , criteriumOmschrijving, scoreStr] = row.split(',');
        
        const werkprocesId = `${kerntaakId}-${werkprocesShortId}`;
        const beoordelaarId = beoordelaarMap[beoordelaarShort];
        
        if (!beoordelaarId) return;

        const allWps = mockKerntaken.flatMap(kt => kt.werkprocessen);
        const werkproces = allWps.find(wp => wp.id === werkprocesId);
        
        if (!werkproces) return;

        const criterium = findCriterion(werkproces, criteriumOmschrijving);
        if (!criterium) return;
        
        const score = parseInt(scoreStr, 10);
        const key = `${studentId}-${werkprocesId}-${beoordelaarId}`;

        if (!assessments[key]) {
            assessments[key] = {
                id: `H-${studentId}-${werkprocesId}-${beoordelaarId}`,
                studentId,
                werkprocesId,
                beoordelaarIds: [beoordelaarId],
                scores: {},
                totaalScore: 0,
                maxScore: 0,
                eindcijfer: 0,
                datum: new Date().toISOString(),
                afnameDatum: new Date().toISOString(), // Defaulting to now
                type: 'individueel',
                status: 'definitief',
                examenType: 'herkansing',
                opmerking: 'Historische data van herkansing vorig schooljaar.',
            };
        }

        assessments[key].scores[criterium.id] = { score, opmerking: '' };
    });

    // Calculate totals and finalize assessments
    Object.values(assessments).forEach(assessment => {
        const werkproces = mockKerntaken
            .flatMap(kt => kt.werkprocessen)
            .find(wp => wp.id === assessment.werkprocesId);
        
        if (werkproces) {
            const criteria = werkproces.criteria;
            assessment.maxScore = criteria.length * 3;
            assessment.totaalScore = Object.values(assessment.scores).reduce((sum, val) => sum + (val.score || 0), 0);
            const calculatedGrade = (assessment.totaalScore / assessment.maxScore) * 9 + 1;
            assessment.eindcijfer = Math.min(10, Math.max(1, calculatedGrade));
        }
        mockBeoordelingen.push(assessment);
    });
};

parseHerkansingen();
