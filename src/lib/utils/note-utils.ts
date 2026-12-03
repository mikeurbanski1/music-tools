import { FretNote } from '../models/Note';
import { STRING_TUNINGS } from './consts';

export const getTuningsForStringCount = (stringCount: number) => {
    return STRING_TUNINGS.filter((tuning) => tuning.strings === stringCount);
};

export function fretPositionEquals(stringIndex1: number, fret1: number, stringIndex2: number, fret2: number): boolean;
export function fretPositionEquals(note1: FretNote, stringIndex2: number, fret2: number): boolean;
export function fretPositionEquals(note1: FretNote, note2: FretNote): boolean;
export function fretPositionEquals(
    arg1: FretNote | number,
    arg2: FretNote | number,
    arg3?: number,
    arg4?: number
): boolean {
    if (arg1 instanceof FretNote && arg2 instanceof FretNote && arg3 === undefined && arg4 === undefined) {
        const note1 = arg1;
        const note2 = arg2;
        return note1.fret === note2.fret && note1.stringIndex === note2.stringIndex;
    } else if (arg1 instanceof FretNote && typeof arg2 === 'number' && typeof arg3 === 'number' && arg4 === undefined) {
        const note1 = arg1;
        const stringIndex2 = arg2;
        const fret2 = arg3;
        return note1.fret === fret2 && note1.stringIndex === stringIndex2;
    } else if (
        typeof arg1 === 'number' &&
        typeof arg2 === 'number' &&
        typeof arg3 === 'number' &&
        typeof arg4 === 'number'
    ) {
        const stringIndex1 = arg1;
        const fret1 = arg2;
        const stringIndex2 = arg3;
        const fret2 = arg4;
        return fret1 === fret2 && stringIndex1 === stringIndex2;
    }

    throw new Error('Invalid arguments for fretPositionEquals: ' + JSON.stringify(arguments));
}
