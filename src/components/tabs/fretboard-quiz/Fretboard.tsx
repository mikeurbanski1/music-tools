import { useState } from 'react';
import type { JSX } from 'react/jsx-dev-runtime';

import type { FretNote, Note, Tuning } from '../../../lib/models/notes';
import { generateFretboardNotes, getNoteAtFret } from '../../../lib/utils/note-utils';
import { FretboardNote } from './FretboardNote';

export interface FretboardProps {
    tuning: Tuning;
    frets?: number;
    strings?: number;
}
export function Fretboard({ tuning, frets = 21, strings = 6 }: FretboardProps) {
    // We will draw the nut (fret 0) at X = 0, and the last fret at X = svgWidth
    // The nut will go from y = 0 to y = svgHeight. The other frets will start and end half a string space from the top and bottom of the SVG.
    // The strings will go from x=0 to x=svgWidth, the top and bottom strings will align with the ends of the frets (and the others evenly spaced within)
    // The note circles for open notes will extend into negative x coordinates, so we will adjust the viewbox to include it

    const stringSpacing = 32; // fixed spacing in SVG coordinate space

    // SVG coordinate space
    const coordSpaceWidth = 1000;
    const coordSpaceHeight = strings * stringSpacing;

    const fretSpacing = coordSpaceWidth / frets; // the space taken by the open notes extends to the left and so does not affect this

    // string index will be 0 for the top (high) string, EXCEPT in tunings, which are conventionally low to high
    const getStringY = (stringIdx: number) => (stringIdx + 0.5) * stringSpacing;
    const getFretX = (fretIndex: number) => fretIndex * fretSpacing; // offset to the right to account for extra open note
    const getNoteCx = (fretIndex: number) => getFretX(fretIndex) - fretSpacing / 2;

    const stringX1 = 0;
    const stringX2 = coordSpaceWidth;

    const fretY1 = getStringY(0);
    const fretY2 = getStringY(strings - 1);

    const noteRadius = fretSpacing * 0.3;

    const viewBoxOffset = Math.abs(getNoteCx(0) - noteRadius);

    const fretboardNotes = generateFretboardNotes(tuning, frets, strings);

    const [selectedNote, setSelectedNote] = useState<FretNote | null>(null);
    const [selectionState, setSelectionState] = useState<'single' | 'exact' | 'class' | null>(null);
    const [highlightedNotes, setHighlightedNotes] = useState<FretNote[]>([]);

    const handleNoteClick = (note: FretNote) => {
        console.log(`Note: ${note.note.name}${note.note.octave}`);
        if (selectedNote?.fret === note.fret && selectedNote?.string === note.string) {
            switch (selectionState) {
                case 'single':
                    const exactNotes = fretboardNotes.exactPitchLookup[`${note.note.name}${note.note.octave}`] || [];
                    setHighlightedNotes(
                        exactNotes.map(({ stringIndex, fret }) => ({ string: stringIndex, fret, note: note.note }))
                    );
                    setSelectionState('exact');
                    break;
                case 'exact':
                    const classNotes = fretboardNotes.pitchClassLookup[note.note.name] || [];
                    setHighlightedNotes(
                        classNotes.map(({ stringIndex, fret }) => ({ string: stringIndex, fret, note: note.note }))
                    );
                    setSelectionState('class');
                    break;
                case 'class':
                    setSelectedNote(null);
                    setHighlightedNotes([]);
                    setSelectionState(null);
                    break;
                default:
                    break;
            }
        } else {
            setSelectedNote(note);
            setSelectionState('single');
            setHighlightedNotes([]);
        }
    };

    return (
        <svg
            viewBox={`${-viewBoxOffset} 0 ${coordSpaceWidth + viewBoxOffset + 1} ${coordSpaceHeight}`}
            id="fretboard"
            className="fretboard"
            style={{ maxWidth: '100%', height: 'auto', border: '1px solid black' }}
        >
            <rect x={-viewBoxOffset} y="0" width={coordSpaceWidth + viewBoxOffset + 1} height="100%" fill="#5c2d08" />

            {Array.from({ length: frets + 1 }).map((_, i) => (
                <line
                    key={`fret-${i}`}
                    x1={getFretX(i)}
                    y1={i === 0 ? 0 : fretY1}
                    x2={getFretX(i)}
                    y2={i === 0 ? coordSpaceHeight : fretY2}
                    stroke="#aaa269"
                    strokeWidth={i === 0 ? 4 : 2}
                />
            ))}

            {Array.from({ length: strings }).map((_, stringIdx) => (
                <line
                    key={`string-${stringIdx}`}
                    x1={stringX1}
                    y1={getStringY(stringIdx)}
                    x2={stringX2}
                    y2={getStringY(stringIdx)}
                    stroke="#747474"
                    strokeWidth="2"
                />
            ))}

            {Array.from({ length: frets }).reduce((acc: JSX.Element[], _, fretIdx) => {
                const markerFrets = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24];
                if (!markerFrets.includes(fretIdx + 1) || fretIdx + 1 > frets) {
                    return acc;
                }
                const markerRadius = fretSpacing * 0.175;
                const markerX = getFretX(fretIdx) + 0.5 * fretSpacing;

                const markerFill = '#a2a2a2';

                if (fretIdx + 1 === 12 || fretIdx + 1 === 24) {
                    acc.push(
                        <circle
                            key={`marker-${fretIdx}-top`}
                            cx={markerX}
                            cy={coordSpaceHeight / 2 - stringSpacing}
                            r={markerRadius}
                            fill={markerFill}
                        />,
                        <circle
                            key={`marker-${fretIdx}-bottom`}
                            cx={markerX}
                            cy={coordSpaceHeight / 2 + stringSpacing}
                            r={markerRadius}
                            fill={markerFill}
                        />
                    );
                } else {
                    acc.push(
                        <circle
                            key={`marker-${fretIdx}`}
                            cx={markerX}
                            cy={coordSpaceHeight / 2}
                            r={markerRadius}
                            fill={markerFill}
                        />
                    );
                }
                return acc;
            }, [] as JSX.Element[])}

            {Array.from({ length: strings }).map((_, stringIdx) =>
                Array.from({ length: frets + 1 }).map((_, fretIdx) => {
                    return (
                        <FretboardNote
                            key={`note-${stringIdx}-${fretIdx}`}
                            fret={fretIdx}
                            string={stringIdx}
                            r={noteRadius}
                            note={getNoteAtFret(tuning, stringIdx, fretIdx)}
                            helperFns={{ getFretX, getNoteCx, getStringY }}
                            handleClick={handleNoteClick}
                            isSelected={selectedNote?.fret === fretIdx && selectedNote?.string === stringIdx}
                            isHighlighted={highlightedNotes.some(
                                (highlighted) => highlighted.string === stringIdx && highlighted.fret === fretIdx
                            )}
                        />
                    );
                })
            )}
        </svg>
    );
}
