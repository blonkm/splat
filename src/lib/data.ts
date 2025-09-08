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
    { id: 'T22-0001', naam: 'Wu, Jason Huan Hou', email: 'jason.wu@example.com', klas: 'AIT-3A' },
    { id: 'T22-0004', naam: 'Colina Tromp, Joendel José', email: 'joendel.colinatromp@example.com', klas: 'AIT-3A' },
    { id: 'T22-0006', naam: 'Gerling, Jake Anthony', email: 'jake.gerling@example.com', klas: 'AIT-3A' },
    { id: 'T22-0016', naam: 'Geerman, Kelvin Mikhail', email: 'kelvin.geerman@example.com', klas: 'AIT-3A' },
    { id: 'T22-0020', naam: 'Badal, Shivam Vijay Hans', email: 'shivam.badal@example.com', klas: 'AIT-3A' },
    { id: 'T22-0021', naam: 'Fuentes, Cedrick Shawn', email: 'cedrick.fuentes@example.com', klas: 'AIT-3A' },
    { id: 'T22-0038', naam: 'Koolman, Dwayne Anthony', email: 'dwayne.koolman@example.com', klas: 'AIT-3A' },
    { id: 'T22-0042', naam: 'Regalis, Jaron Daniël', email: 'jaron.regalis@example.com', klas: 'AIT-3A' },
    { id: 'T22-0047', naam: 'Daly, Terentius Andrew', email: 'terentius.daly@example.com', klas: 'AIT-3A' },
    { id: 'T22-0071', naam: 'Robles De Medina, Denzel Raphaël', email: 'denzel.roblesdemedina@example.com', klas: 'AIT-3A' },
    { id: 'T22-0073', naam: 'Farro, Brandon Gion', email: 'brandon.farro@example.com', klas: 'AIT-3A' },
    { id: 'T22-0075', naam: 'Tenorio Aguilar, Diana Carolina', email: 'diana.tenorioaguilar@example.com', klas: 'AIT-3A' },
    { id: 'T22-0081', naam: 'Geerman, Jael Aristyd', email: 'jael.geerman@example.com', klas: 'AIT-3A' },
    { id: 'T22-0083', naam: 'James, Jeremiah John', email: 'jeremiah.james@example.com', klas: 'AIT-3A' },
    { id: 'T22-0124', naam: 'De Cuba, Derwin Denilson Victor', email: 'derwin.decuba@example.com', klas: 'AIT-3A' },
    { id: 'T22-0145', naam: 'Nicolaas, Hayley Dara Vi', email: 'hayley.nicolaas@example.com', klas: 'AIT-3A' },
    { id: 'T22-0156', naam: 'Kock, Jayden Jave Jerremy', email: 'jayden.kock@example.com', klas: 'AIT-3A' },
    { id: 'T22-0157', naam: 'Yarzagaray , Luis Alejandro', email: 'luis.yarzagaray@example.com', klas: 'AIT-3A' },
    { id: 'T22-0176', naam: 'Kock, Andrey Christian Jordan', email: 'andrey.kock@example.com', klas: 'AIT-3A' },
    { id: 'T22-0184', naam: 'Ospina Torres, John Erik', email: 'john.ospinatorres@example.com', klas: 'AIT-3A' },
    { id: 'T22-0185', naam: 'Van Cooten, Jared Dominic Antonio', email: 'jared.vancooten@example.com', klas: 'AIT-3A' },
    { id: 'T22-0136', naam: 'Kock, Kyan Curtis', email: 'kyan.kock@example.com', klas: 'AIT-3A' },
    { id: 'T22-0195', naam: 'Felix, Rylan Vanrick', email: 'rylan.felix@example.com', klas: 'AIT-3A' },
    { id: 'T22-0159', naam: 'Wu, Kuan Ming', email: 'kuan.wu@example.com', klas: 'AIT-3A' },
    { id: 'T22-0199', naam: 'Rabang, Sanjee Jhaell', email: 'sanjee.rabang@example.com', klas: 'AIT-3A' },
    { id: 'T22-0002', naam: 'Maduro, Ethiën Luwshjen Alexander', email: 'ethiën.maduro@example.com', klas: 'EIT-3A' },
    { id: 'T22-0009', naam: 'Wernet, Timothé Mathieu', email: 'timothé.wernet@example.com', klas: 'EIT-3A' },
    { id: 'T22-0012', naam: 'Florencio, Kevin Patrick', email: 'kevin.florencio@example.com', klas: 'EIT-3A' },
    { id: 'T22-0091', naam: 'Diaz, Joël Jacinto', email: 'joël.diaz@example.com', klas: 'EIT-3A' },
    { id: 'T22-0111', naam: 'Rampersaud, Dyllan Kendall', email: 'dyllan.rampersaud@example.com', klas: 'EIT-3A' },
    { id: 'T22-0115', naam: 'Jansen, Gabrielangelo Justin', email: 'gabrielangelo.jansen@example.com', klas: 'EIT-3A' },
    { id: 'T22-0121', naam: 'Poke, Hata Rogean', email: 'hata.poke@example.com', klas: 'EIT-3A' },
    { id: 'T22-0140', naam: 'Navarro Valbuena, Emerson Anthony', email: 'emerson.navarrovalbuena@example.com', klas: 'EIT-3A' },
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

export const mockBeoordelingen: Beoordeling[] = [];
