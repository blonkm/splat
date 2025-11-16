import type { Beoordelaar } from '../types';

const defaultPassword = 'SPL2025';

export const mockBeoordelaars: Beoordelaar[] = [
    { id: 'dviolenus', naam: 'Deanira Violenus', organisatie: 'EPI', email: 'dviolenus@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'crelgin', naam: 'Clyde Elgin', organisatie: 'EPI', email: 'crelgin@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'rpoulina', naam: 'Roderic Poulina', organisatie: 'EPI', email: 'radpoulina@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'mvanderblonk', naam: 'Michiel van der Blonk', organisatie: 'EPI', email: 'pmvanderblonk@epiaruba.com', rol: 'examenfunctionaris', actief: true, wachtwoord: defaultPassword },
    { id: 'jgeorge', naam: 'Jainayro George', organisatie: 'EPI', email: 'jggeorge@epiaruba.com', rol: 'docent', actief: false, wachtwoord: defaultPassword },
    { id: 'rpieters', naam: 'Robert Pieters', organisatie: 'EPI', email: 'rrpieters@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'ageerman', naam: 'Anna-Marila Geerman', organisatie: 'EPI', email: 'amgeerman@epiaruba.com', rol: 'docent', actief: false, wachtwoord: defaultPassword },
    { id: 'smartinus', naam: 'Soraima Martinus', organisatie: 'EPI', email: 'sxmartinus@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'mdupersoy', naam: 'Marco Dupersoy', organisatie: 'EPI', email: 'mdupersoy@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'rrasmijn', naam: 'Remigio Rasmijn', organisatie: 'EPI', email: 'rrasmijn@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
];
