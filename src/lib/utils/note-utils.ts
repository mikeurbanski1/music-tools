import type { Note, Tuning } from '../models/notes';

// string index here is still the string from top to bottom, so we need to convert to the tuning index
export const getNoteAtFret = (tuning: Tuning, stringIndex: number, fretIndex: number): Note => {
    const openNote = tuning.notes[tuning.strings - stringIndex - 1];
    const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const openNoteIndex = notes.indexOf(openNote.name);
    const noteIndex = (openNoteIndex + fretIndex) % notes.length;
    const octave = openNote.octave + Math.floor((openNoteIndex + fretIndex) / notes.length);
    return { name: notes[noteIndex], octave };
};

interface GenerateFretboardNotesReturn {
    notes: Note[][];
    frets: number;
    strings: number;
    pitchClassLookup: Record<string, { stringIndex: number; fret: number }[]>;
    exactPitchLookup: Record<string, { stringIndex: number; fret: number }[]>;
}
export const generateFretboardNotes = (
    tuning: Tuning,
    frets: number,
    strings: number
): GenerateFretboardNotesReturn => {
    const pitchClassLookup: Record<string, { stringIndex: number; fret: number }[]> = {};
    const exactPitchLookup: Record<string, { stringIndex: number; fret: number }[]> = {};
    const notes = Array.from({ length: strings }).map((_, stringIdx) =>
        Array.from({ length: frets }).map((_, fret) => {
            const note = getNoteAtFret(tuning, stringIdx, fret);
            const pitchClass = note.name;
            const exactPitch = `${note.name}${note.octave}`;

            if (!pitchClassLookup[pitchClass]) {
                pitchClassLookup[pitchClass] = [];
            }
            pitchClassLookup[pitchClass].push({ stringIndex: stringIdx, fret });

            if (!exactPitchLookup[exactPitch]) {
                exactPitchLookup[exactPitch] = [];
            }
            exactPitchLookup[exactPitch].push({ stringIndex: stringIdx, fret });

            return note;
        })
    );
    return {
        notes,
        frets,
        strings,
        pitchClassLookup,
        exactPitchLookup,
    };
};
