import { ALL_NOTES } from '../utils/consts';
import { fretPositionEquals } from '../utils/note-utils';

export class Note {
    name: string;
    pitchClass: string;
    octave: number;

    constructor(name: string);
    constructor(pitchClass: string, octave: number);
    constructor(nameOrPitchClass: string, octave?: number) {
        if (octave === undefined) {
            this.name = nameOrPitchClass;
            const refNote = ALL_NOTES.get(nameOrPitchClass);
            if (!refNote) {
                throw new Error(`Note ${nameOrPitchClass} not found in ALL_NOTES`);
            }
            this.pitchClass = refNote.pitchClass;
            this.octave = refNote.octave;
        } else {
            this.name = `${nameOrPitchClass}${octave}`;
            this.pitchClass = nameOrPitchClass;
            this.octave = octave;
        }
    }

    equals(pitchClass: string, octave: number): boolean;
    equals(name: string): boolean;
    equals(other?: Note | null): boolean;
    equals(arg1?: Note | string | null, octave?: number) {
        if (!arg1) {
            return false;
        }
        if (arg1 instanceof Note) {
            return this.pitchClass === arg1.pitchClass && this.octave === arg1.octave;
        } else if (typeof arg1 === 'string' && octave !== undefined) {
            return this.pitchClass === arg1 && this.octave === octave;
        } else if (typeof arg1 === 'string') {
            return this.name === arg1;
        }
        return false;
    }
}

export class FretNote extends Note {
    fret: number;
    stringIndex: number;

    constructor(name: string, fret: number, stringIndex: number);
    constructor(pitchClass: string, octave: number, fret: number, stringIndex: number);
    constructor(
        nameOrPitchClass: string,
        fretOrOctave: number,
        stringIndexOrFret: number,
        stringIndexOrUndefined?: number
    ) {
        if (stringIndexOrUndefined === undefined) {
            super(nameOrPitchClass);
            this.fret = fretOrOctave;
            this.stringIndex = stringIndexOrFret;
        } else {
            super(nameOrPitchClass, fretOrOctave);
            this.fret = stringIndexOrFret;
            this.stringIndex = stringIndexOrUndefined;
        }
    }

    equals(stringIndex: number, fret: number): boolean;
    equals(pitchClass: string, octave: number, stringIndex: number, fret: number): boolean;
    equals(name: string): boolean;
    equals(other?: FretNote | null): boolean;
    equals(arg1?: Note | string | number | null, arg2?: number, arg3?: number, arg4?: number) {
        if (arg1 === undefined || arg1 === null) {
            return false;
        } else if (arg1 instanceof FretNote) {
            return super.equals(arg1) && fretPositionEquals(this, arg1);
        } else if (typeof arg1 === 'number' && arg2 !== undefined) {
            const stringIndex = arg1;
            const fret = arg2;
            return fretPositionEquals(this, stringIndex, fret);
        } else if (typeof arg1 === 'string' && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined) {
            const pitchClass = arg1;
            const octave = arg2;
            const stringIndex = arg3;
            const fret = arg4;
            return (
                this.pitchClass === pitchClass && this.octave === octave && fretPositionEquals(this, stringIndex, fret)
            );
        } else if (typeof arg1 === 'string') {
            return this.name === arg1;
        }
        throw new Error('Invalid arguments for FretNote.equals method: ' + JSON.stringify(arguments));
    }
}
