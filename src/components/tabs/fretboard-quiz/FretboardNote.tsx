import type { Note } from '../../../lib/models/notes';

export interface FretboardNoteProps {
    cx: number;
    cy: number;
    r: number;
    fill?: string;
    note: Note;
}
export function FretboardNote({ cx, cy, r, fill = 'grey', note }: FretboardNoteProps) {
    return (
        <circle
            cx={cx}
            cy={cy}
            r={r}
            fill={fill}
            onClick={() => console.log(`Note: ${note.name}${note.octave}`)}
            style={{ cursor: 'pointer' }}
        />
    );
}
