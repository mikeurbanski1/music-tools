import type { FretNote } from '../../../lib/models/Note';

export interface FretboardNoteProps {
    fret: number;
    string: number;
    r: number;
    note: FretNote;
    helperFns: {
        getStringY: (stringIdx: number) => number;
        getFretX: (fretIndex: number) => number;
        getNoteCx: (fretIndex: number) => number;
    };
    handleClick: (note: FretNote) => void;
    isSelected: boolean;
    isHighlighted: boolean;
}
export function FretboardNote({
    fret,
    string,
    r,
    note,
    helperFns: { getStringY, getNoteCx },
    handleClick,
    isSelected,
    isHighlighted,
}: FretboardNoteProps) {
    return (
        <g
            transform={`translate(${getNoteCx(fret)} ${getStringY(string)})`}
            onClick={() => {
                console.log(`Note: ${note.name}`);
                handleClick(note);
            }}
            style={{ cursor: 'pointer' }}
        >
            <circle
                cx={0}
                cy={0}
                r={r}
                fill={isSelected ? 'yellow' : isHighlighted ? 'lightblue' : 'transparent'}
                pointerEvents="all"
            />
            <text
                visibility={isSelected || isHighlighted ? 'visible' : 'hidden'}
                x={0}
                y={1}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={r * 0.8}
                fill="black"
            >
                {note.pitchClass}
                {note.octave}
            </text>
        </g>
    );
}
