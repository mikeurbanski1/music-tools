import type { Note, Tuning } from '../models/notes';

export const NOTE_NAMES_SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const NOTE_NAMES_FLATS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export const ALL_NOTES: Record<string, Note> = Array.from(new Set([...NOTE_NAMES_SHARPS, ...NOTE_NAMES_FLATS])).reduce(
    (acc, note) => {
        for (let octave = 1; octave <= 7; octave++) {
            acc[`${note}${octave}`] = { name: note, octave };
        }
        return acc;
    },
    {} as Record<string, Note>
);

console.log(ALL_NOTES);

export const STRING_TUNINGS: Tuning[] = [
    {
        name: 'standard',
        strings: 6,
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
