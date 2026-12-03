export interface Tuning {
    name: string;
    strings: number;
    notes: Note[];
}

export interface Note {
    name: string;
    octave: number;
}

export interface FretNote {
    fret: number;
    string: number;
    note: Note;
}
