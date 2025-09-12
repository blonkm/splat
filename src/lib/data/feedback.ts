
import { FeedbackItem } from '../types';

export let mockFeedbackItems: FeedbackItem[] = [
    {
        id: 'FB-1',
        title: 'Donkere Modus',
        description: 'Een donkere modus zou fijner zijn voor de ogen, vooral bij langdurig gebruik in de avonduren.',
        type: 'feature',
        status: 'open',
        votes: 12,
        authorId: 'crelgin',
        createdAt: new Date('2024-05-10T10:00:00Z').toISOString(),
        comments: [],
    },
    {
        id: 'FB-2',
        title: 'Exporteren naar Excel',
        description: 'Ik zou graag de resultaten van een student willen exporteren naar een Excel-bestand in plaats van alleen CSV.',
        type: 'feature',
        status: 'in-progress',
        votes: 8,
        authorId: 'dviolenus',
        createdAt: new Date('2024-05-12T14:30:00Z').toISOString(),
        comments: [
            {
                authorId: 'mvanderblonk',
                comment: 'Goed idee, dit zou het makkelijker maken om rapportages te maken.',
                createdAt: new Date('2024-05-12T15:00:00Z').toISOString(),
            }
        ],
    },
    {
        id: 'FB-3',
        title: 'Notificaties voor openstaande beoordelingen',
        description: 'Kan ik een notificatie krijgen op het dashboard als ik nog een gezamenlijke beoordeling moet afronden?',
        type: 'idea',
        status: 'open',
        votes: 5,
        authorId: 'rpoulina',
        createdAt: new Date('2024-05-15T09:00:00Z').toISOString(),
        comments: [],
    },
     {
        id: 'FB-4',
        title: 'Bug: Sorteerfunctie op studentenpagina werkt niet op mobiel',
        description: 'Als ik op mijn telefoon de studentenlijst probeer te sorteren, gebeurt er niets.',
        type: 'bug',
        status: 'done',
        votes: 3,
        authorId: 'jgeorge',
        createdAt: new Date('2024-05-11T11:00:00Z').toISOString(),
        comments: [],
    },
];
