import type { Note, Tuning } from '../models/notes';

export const getNoteAtFret = (tuning: Tuning, stringIndex: number, fretIndex: number): Note => {
    const openNote = tuning.notes[stringIndex];
    const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const openNoteIndex = notes.indexOf(openNote.name);
    const noteIndex = (openNoteIndex + fretIndex) % notes.length;
    const octave = openNote.octave + Math.floor((openNoteIndex + fretIndex) / notes.length);
    return { name: notes[noteIndex], octave };
};
