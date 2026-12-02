export interface Tuning {
    name: string;
    notes: Note[];
}

export interface Note {
    name: string;
    octave: number;
}
