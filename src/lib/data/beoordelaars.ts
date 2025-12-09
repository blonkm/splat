import type { Beoordelaar } from '../types';

const defaultPassword = 'SPL2025';

export const mockBeoordelaars: Beoordelaar[] = [
    { id: 'dviolenus', naam: 'Deanira Violenus', afkorting: 'DVV', organisatie: 'EPI', email: 'dviolenus@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'crelgin', naam: 'Clyde Elgin', afkorting: 'CRE', organisatie: 'EPI', email: 'crelgin@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'rpoulina', naam: 'Roderic Poulina', afkorting: 'RAP', organisatie: 'EPI', email: 'radpoulina@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'pmvanderblonk', naam: 'Michiel van der Blonk', afkorting: 'PMB', organisatie: 'EPI', email: 'pmvanderblonk@epiaruba.com', rol: 'examenfunctionaris', actief: true, wachtwoord: defaultPassword },
    { id: 'jgeorge', naam: 'Jainayro George', afkorting: 'JGG', organisatie: 'EPI', email: 'jggeorge@epiaruba.com', rol: 'docent', actief: false, wachtwoord: defaultPassword },
    { id: 'rpieters', naam: 'Robert Pieters', afkorting: 'RPI', organisatie: 'EPI', email: 'rrpieters@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'ageerman', naam: 'Anna-Marila Geerman', afkorting: 'AMG', organisatie: 'EPI', email: 'amgeerman@epiaruba.com', rol: 'docent', actief: false, wachtwoord: defaultPassword },
    { id: 'smartinus', naam: 'Soraima Martinus', afkorting: 'SXM', organisatie: 'EPI', email: 'sxmartinus@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'mdupersoy', naam: 'Marco Dupersoy', afkorting: 'MOD', organisatie: 'EPI', email: 'mdupersoy@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'rrasmijn', naam: 'Remigio Rasmijn', afkorting: 'RJR', organisatie: 'EPI', email: 'rjrasmijn@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
    { id: 'fwernet', naam: 'Francis Wernet', afkorting: 'FAW', organisatie: 'EPI', email: 'fawernet@epiaruba.com', rol: 'docent', actief: true, wachtwoord: defaultPassword },
];
