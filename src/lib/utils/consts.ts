import { Note } from '../models/Note';
import { Tuning } from '../models/notes';

export const PITCH_CLASSES_SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const NOTE_NAMES_FLATS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
export const OCTAVES = [1, 2, 3, 4, 5, 6, 7];

export const ALL_NOTES: Map<string, Note> = Array.from(new Set([...PITCH_CLASSES_SHARPS, ...NOTE_NAMES_FLATS])).reduce(
    (acc, note) => {
        OCTAVES.forEach((octave) => {
            acc.set(`${note}${octave}`, new Note(note, octave));
        });
        return acc;
    },
    new Map<string, Note>()
);

console.log(ALL_NOTES);

export const STRING_TUNINGS: Tuning[] = [
    {
        name: 'Standard',
        strings: 6,
        notes: [
            ALL_NOTES.get('E2')!,
            ALL_NOTES.get('A2')!,
            ALL_NOTES.get('D3')!,
            ALL_NOTES.get('G3')!,
            ALL_NOTES.get('B3')!,
            ALL_NOTES.get('E4')!,
        ],
    },
    {
        name: 'Drop D',
        strings: 6,
        notes: [
            ALL_NOTES.get('D2')!,
            ALL_NOTES.get('A2')!,
            ALL_NOTES.get('D3')!,
            ALL_NOTES.get('G3')!,
            ALL_NOTES.get('B3')!,
            ALL_NOTES.get('E4')!,
        ],
    },
    {
        name: 'Standard',
        strings: 4,
        notes: [ALL_NOTES.get('E1')!, ALL_NOTES.get('A1')!, ALL_NOTES.get('D2')!, ALL_NOTES.get('G2')!],
    },
    {
        name: 'Drop D',
        strings: 4,
        notes: [ALL_NOTES.get('D1')!, ALL_NOTES.get('A1')!, ALL_NOTES.get('D2')!, ALL_NOTES.get('G2')!],
    },
];

export const TUNINGS_BY_STRING_COUNT = STRING_TUNINGS.reduce((acc, tuning) => {
    if (!acc.has(tuning.strings)) {
        acc.set(tuning.strings, []);
    }
    acc.get(tuning.strings)!.push(tuning);
    return acc;
}, new Map<number, Tuning[]>());
