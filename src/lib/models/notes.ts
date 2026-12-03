import { Note } from './Note';

export interface Tuning {
    name: string;
    strings: number;
    notes: Note[];
}
