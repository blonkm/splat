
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
K3,W2,Corr2,T22-0001,T22-0001@my.epiaruba.com,Wu,Jason Huan Hou,AIT-3A,Doumenteren,2`;

type HerkansingRecord = {
    Kerntaak: string;
    Werkproces: string;
    Beoordelaar: 'Corr1' | 'Corr2';
    Nummer: string;
    Criterium: string;
    Beoordeling: number;
};

function parseHerkansingen(data: string): HerkansingRecord[] {
    const lines = data.trim().split('\n');
    const headers = lines[0].split(',');
    return lines.slice(1).map(line => {
        const values = line.split(',');
        return headers.reduce((obj, header, index) => {
            const value = values[index];
            if (header === 'Beoordeling') {
                (obj as any)[header] = parseInt(value, 10);
            } else {
                 (obj as any)[header] = value;
            }
            return obj;
        }, {} as HerkansingRecord);
    });
}

function createBeoordelingenFromHerkansingen(records: HerkansingRecord[]): Beoordeling[] {
    const grouped = new Map<string, HerkansingRecord[]>();

    for (const record of records) {
        const key = `${record.Nummer}-${record.Kerntaak}-${record.Werkproces}-${record.Beoordelaar}`;
        if (!grouped.has(key)) {
            grouped.set(key, []);
        }
        grouped.get(key)!.push(record);
    }

    const beoordelingen: Beoordeling[] = [];

    for (const [key, group] of grouped.entries()) {
        const firstRecord = group[0];
        const werkprocesId = `${firstRecord.Kerntaak}-${firstRecord.Werkproces}`;
        const kerntaak = mockKerntaken.find(k => k.id === firstRecord.Kerntaak);
        const werkproces = kerntaak?.werkprocessen.find(w => w.id === werkprocesId);

        if (!werkproces) {
            console.warn(`Werkproces ${werkprocesId} not found for key ${key}`);
            continue;
        }

        const scores: { [criteriumId: string]: number } = {};
        for (const record of group) {
            const criterium = werkproces.criteria.find(c => c.omschrijving === record.Criterium);
            if (criterium) {
                scores[criterium.id] = record.Beoordeling;
            } else {
                 console.warn(`Criterium ${record.Criterium} not found for werkproces ${werkprocesId}`);
            }
        }

        const totaalScore = Object.values(scores).reduce((sum, val) => sum + val, 0);
        const maxScore = werkproces.criteria.length * 3;
        const eindcijfer = maxScore > 0 ? Math.min(10, Math.max(1, (totaalScore / maxScore) * 9 + 1)) : 1;
        
        const beoordelaarId = firstRecord.Beoordelaar === 'Corr1' ? 'dviolenus' : 'crelgin';

        beoordelingen.push({
            id: `B-herkansing-${key}-${Date.now()}-${Math.random()}`,
            studentId: firstRecord.Nummer,
            werkprocesId,
            beoordelaarIds: [beoordelaarId],
            scores,
            totaalScore,
            maxScore,
            eindcijfer,
            datum: new Date().toISOString(),
            type: 'individueel',
            examenType: 'herkansing',
            status: 'concept',
        });
    }

    return beoordelingen;
}


const parsedHerkansingen = parseHerkansingen(herkansingenData);
const nieuweBeoordelingen = createBeoordelingenFromHerkansingen(parsedHerkansingen);

export const mockBeoordelingen: Beoordeling[] = [...nieuweBeoordelingen];

    