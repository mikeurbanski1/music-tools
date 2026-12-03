import { useState } from 'react';

import type { Note } from '../../../lib/models/notes';

export interface FretboardNoteProps {
    cx: number;
    cy: number;
    r: number;
    fill?: string;
    note: Note;
}
export function FretboardNote({ cx, cy, r, fill = 'grey', note }: FretboardNoteProps) {
    const [isHighlighted, setIsHighlighted] = useState(false);

    return (
        <g
            transform={`translate(${cx} ${cy})`}
            onClick={() => {
                setIsHighlighted(!isHighlighted);
                console.log(`Note: ${note.name}${note.octave}`);
            }}
            style={{ cursor: 'pointer' }}
        >
            <circle cx={0} cy={0} r={r} fill={isHighlighted ? 'yellow' : 'transparent'} pointerEvents="all" />
            <text
                visibility={isHighlighted ? 'visible' : 'hidden'}
                x={0}
                y={1}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={r * 0.8}
                fill="black"
            >
                {note.name}
                {note.octave}
            </text>
        </g>
    );
}
