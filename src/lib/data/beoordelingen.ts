import type { Beoordeling } from '../types';
import { mockKerntaken } from './kerntaken';

export let mockBeoordelingen: Beoordeling[] = [
  // Existing mock data can be prepended here if needed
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
