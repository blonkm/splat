







export interface Criterium {
  id: string;
  omschrijving: string;
  uitleg?: string;
}

export interface Werkproces {
  id: string;
  naam: string;
  criteria: Criterium[];
  beoordelaars?: string[];
}

export interface Kerntaak {
  id: string;
  naam: string;
  werkprocessen: Werkproces[];
}

export interface Student {
  id: string;
  voornaam: string;
  achternaam: string;
  email: string;
  klas: string;
}

export interface Beoordelaar {
  id: string;
  naam: string;
  afkorting: string;
  organisatie: string;
  email: string;
  rol: 'docent' | 'examenfunctionaris';
  actief?: boolean;
  wachtwoord: string;
}

export type ExamenType = 'proefexamen' | 'examen' | 'herkansing';

export type CriteriumScore = {
  score: number;
  opmerking?: string;
};

export interface Beoordeling {
  id: string;
  studentId: string;
  werkprocesId: string;
  beoordelaarIds: string[];
  scores: { [criteriumId: string]: CriteriumScore };
  totaalScore: number;
  maxScore: number;
  eindcijfer: number;
  datum: string; // Submission date
  afnameDatum?: string; // Assessment date
  type?: 'individueel' | 'gezamenlijk';
  status?: 'concept' | 'definitief' | 'ingevoerd';
  examenType: ExamenType;
  opmerking?: string;
}

export interface Formulier {
  id: string;
  naam: string;
  url: string;
  restricted?: boolean;
}

export type FeedbackStatus = 'open' | 'in-progress' | 'done' | 'wont-do';
export type FeedbackType = 'feature' | 'bug' | 'idea';

export interface FeedbackItem {
  id: string;
  title: string;
  description: string;
  type: FeedbackType;
  status: FeedbackStatus;
  votes: number;
  authorId: string;
  createdAt: string;
  comments: {
    authorId: string;
    comment: string;
    createdAt: string;
  }[];
}


// Add this to the end of the file
declare module 'firebase/auth' {
  interface User {
    customClaims?: { [key: string]: any };
  }
}
