import type { Tuning } from '../models/notes';

export const NOTE_NAMES_SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const NOTE_NAMES_FLATS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export const STRING_TUNINGS: Tuning[] = [
    {
        name: 'standard',
        notes: [
            { name: 'E', octave: 2 },
            { name: 'A', octave: 2 },
            { name: 'D', octave: 3 },
            { name: 'G', octave: 3 },
            { name: 'B', octave: 3 },
            { name: 'E', octave: 4 },
        ],
    },
];
