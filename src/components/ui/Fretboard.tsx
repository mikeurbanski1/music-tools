import { STRING_TUNINGS } from '../../lib/utils/consts';
import { getNoteAtFret } from '../../lib/utils/note-utils';
import { FretboardNote } from './FretboardNote';

export function Fretboard() {
    // Logical dimensions (what we're drawing)
    const strings = 6;
    const frets = 21;

    // Spacing and padding - all in the same coordinate space
    const paddingLeft = 50;
    const paddingRight = 50;
    const paddingTop = 40;
    const paddingBottom = 40;

    const stringSpacing = 40; // Fixed spacing between strings

    // SVG coordinate space - defines the "canvas" size
    const viewBoxWidth = 1000;
    const viewBoxHeight = paddingTop + paddingBottom + (strings - 1) * stringSpacing;

    // Calculate derived dimensions
    const availableWidth = viewBoxWidth - paddingLeft - paddingRight;
    const availableHeight = viewBoxHeight - paddingTop - paddingBottom;
    const centerY = availableHeight / 2 + paddingTop;

    const fretSpacing = availableWidth / frets; // account for open note

    const tuning = STRING_TUNINGS[0];

    const getStringY = (stringIndex: number) => paddingTop + stringIndex * stringSpacing;
    const getFretX = (fretIndex: number) => paddingLeft + fretIndex * fretSpacing + 0.5 * fretSpacing; // offset to the right to account for extra open note

    const stringX1 = paddingLeft + 0.5 * fretSpacing;
    const stringX2 = viewBoxWidth - paddingRight + 0.5 * fretSpacing;
    const fretY1 = paddingTop;
    const fretY2 = viewBoxHeight - paddingBottom;

    return (
        <svg
            viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
            id="fretboard"
            className="fretboard"
            style={{ maxWidth: '100%', height: 'auto', border: '1px solid black' }} // Responsive scaling
        >
            {Array.from({ length: strings }).map((_, i) => (
                <line
                    key={`string-${i}`}
                    x1={stringX1}
                    y1={getStringY(i)}
                    x2={stringX2}
                    y2={getStringY(i)}
                    stroke="black"
                    strokeWidth="2"
                />
            ))}
            {Array.from({ length: frets + 1 }).map((_, i) => (
                <line
                    key={`fret-${i}`}
                    x1={getFretX(i)}
                    y1={fretY1}
                    x2={getFretX(i)}
                    y2={fretY2}
                    stroke="gray"
                    strokeWidth={i === 0 ? 3 : 1.5}
                />
            ))}

            {/* fretboard marker dots */}
            {Array.from({ length: frets }).map((_, fretIdx) => {
                const markerFrets = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24];
                if (!markerFrets.includes(fretIdx + 1) || fretIdx + 1 > frets) {
                    return null;
                }
                const markerRadius = fretSpacing * 0.2;
                const markerX = getFretX(fretIdx + 0.5);

                if (fretIdx + 1 === 12 || fretIdx + 1 === 24) {
                    return (
                        <>
                            <circle
                                key={`marker-${fretIdx}-top`}
                                cx={markerX}
                                cy={centerY - stringSpacing}
                                r={markerRadius}
                                fill="black"
                            />
                            <circle
                                key={`marker-${fretIdx}-bottom`}
                                cx={markerX}
                                cy={centerY + stringSpacing}
                                r={markerRadius}
                                fill="black"
                            />
                        </>
                    );
                } else {
                    return <circle key={`marker-${fretIdx}`} cx={markerX} cy={centerY} r={markerRadius} fill="black" />;
                }
            })}

            {Array.from({ length: strings }).map((_, stringIdx) =>
                Array.from({ length: frets + 1 }).map((_, fretIdx) => {
                    const noteRadius = fretSpacing * 0.3;
                    return (
                        <FretboardNote
                            key={`note-${stringIdx}-${fretIdx}`}
                            cx={getFretX(fretIdx - 0.5)}
                            cy={getStringY(stringIdx)}
                            r={noteRadius}
                            note={getNoteAtFret(tuning, strings - stringIdx - 1, fretIdx)}
                        />
                    );
                    // return (
                    //     <circle
                    //         key={`note-${stringIdx}-${fretIdx}`}
                    //         cx={getFretX(fretIdx + 0.5)}
                    //         cy={getStringY(stringIdx)}
                    //         r={noteRadius}
                    //         fill="none"
                    //         stroke="blue"
                    //         strokeWidth="1"
                    //         className="fretboard-note"
                    //         style={{ cursor: 'pointer' }}
                    //         onClick={() => console.log(`String ${stringIdx}, Fret ${fretIdx}`)}
                    //     />
                    // );
                })
            )}
        </svg>
    );
}
