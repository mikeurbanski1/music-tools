import { appendToMapArray } from '../utils/collection-utils';
import { PITCH_CLASSES_SHARPS } from '../utils/consts';
import { FretNote } from './Note';
import { Tuning } from './notes';

export class Fretboard {
    tuning: Tuning;
    frets: number;
    strings: number;

    private notes: FretNote[][];
    private pitchClassLookup: Map<string, FretNote[]>;
    private exactPitchLookup: Map<string, FretNote[]>;

    // string index here is still the string from top to bottom, so we need to convert to the tuning index
    static getNoteAtFret = (tuning: Tuning, stringIndex: number, fretIndex: number): FretNote => {
        const openNote = tuning.notes[tuning.strings - stringIndex - 1];
        const openNoteIndex = PITCH_CLASSES_SHARPS.indexOf(openNote.pitchClass);
        const noteIndex = (openNoteIndex + fretIndex) % PITCH_CLASSES_SHARPS.length;
        const octave = openNote.octave + Math.floor((openNoteIndex + fretIndex) / PITCH_CLASSES_SHARPS.length);
        return new FretNote(PITCH_CLASSES_SHARPS[noteIndex], octave, fretIndex, stringIndex);
    };

    constructor(tuning: Tuning, frets: number) {
        this.tuning = tuning;
        this.frets = frets;
        this.strings = tuning.strings;
        this.pitchClassLookup = new Map();
        this.exactPitchLookup = new Map();
        this.notes = Array.from({ length: this.strings }).map((_, stringIdx) =>
            Array.from({ length: frets + 1 }).map((_, fret) => {
                const note = Fretboard.getNoteAtFret(this.tuning, stringIdx, fret);
                appendToMapArray(this.pitchClassLookup, note.pitchClass, note);
                appendToMapArray(this.exactPitchLookup, note.name, note);
                return Fretboard.getNoteAtFret(this.tuning, stringIdx, fret);
            })
        );
    }

    getNoteAt(stringIndex: number, fret: number): FretNote {
        return this.notes[stringIndex][fret];
    }

    getSamePitch(note: FretNote): FretNote[] {
        return this.exactPitchLookup.get(note.name) || [];
    }

    getSamePitchClass(note: FretNote): FretNote[] {
        return this.pitchClassLookup.get(note.pitchClass) || [];
    }
}
