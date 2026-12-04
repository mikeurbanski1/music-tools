import { useState } from 'react';

import { Fretboard } from '../../../lib/models/Fretboard';
import { FretNote } from '../../../lib/models/Note';
import { OCTAVES, PITCH_CLASSES_SHARPS, STRING_TUNINGS, TUNINGS_BY_STRING_COUNT } from '../../../lib/utils/consts';
import { InteractiveFretboard } from './InteractiveFretboard';

const defaultTuning = STRING_TUNINGS[0];
const defaultFrets = 21;
const minFrets = 15;
const maxFrets = 24;

const fretRangeForQuiz = 8; // 0 - 7th fret notes

const stringCountSelection = Array.from(TUNINGS_BY_STRING_COUNT.keys()).sort();

export function FretboardQuiz() {
    const [tuning, setTuning] = useState(defaultTuning);
    const [frets, setFrets] = useState(defaultFrets);
    const [matchOctave, setMatchOctave] = useState(false);
    const [quizStarted, setQuizStarted] = useState(false);

    const [currentNote, setCurrentNote] = useState<FretNote | null>(null);
    const [hasCorrectAnswer, setHasCorrectAnswer] = useState(false);
    const [pitchAnswer, setPitchAnswer] = useState<string | null>(null);
    const [octaveAnswer, setOctaveAnswer] = useState<number | null>(null);

    const fretboard = new Fretboard(tuning, frets);

    const resetQuiz = () => {
        console.log('Resetting quiz');
        setQuizStarted(false);
        setCurrentNote(null);
        setHasCorrectAnswer(false);
        setPitchAnswer(null);
        setOctaveAnswer(null);
    };

    const checkAnswer = (pitch: string | null, octave: number | null) => {
        if (!currentNote) {
            return;
        }
        const isPitchCorrect = pitch === currentNote.pitchClass;
        const isOctaveCorrect = !matchOctave || octave === currentNote.octave;
        setHasCorrectAnswer(isPitchCorrect && isOctaveCorrect);
    };

    const startStopQuiz = () => {
        console.log(`Starting quiz with tuning: ${tuning.name}, frets: ${frets}, matchOctave: ${matchOctave}`);
        if (quizStarted) {
            resetQuiz();
        } else {
            setQuizStarted(true);
            newNote();
        }
    };

    const handlePitchAnswer = (note: string) => {
        setPitchAnswer(note);
        checkAnswer(note, octaveAnswer);
    };

    const handleOctaveAnswer = (octave: number) => {
        setOctaveAnswer(octave);
        checkAnswer(pitchAnswer, octave);
    };

    const newNote = () => {
        console.log('Generating new note');
        const randomString = Math.floor(Math.random() * tuning.strings);
        const randomFret = Math.floor(Math.random() * fretRangeForQuiz);
        const note = fretboard.getNoteAt(randomString, randomFret);
        setCurrentNote(note);
        setHasCorrectAnswer(false);
    };

    return (
        <div className="fretboard-quiz">
            <InteractiveFretboard
                fretboard={fretboard}
                quizStarted={quizStarted}
                quizNotes={quizStarted && currentNote ? [currentNote] : undefined}
            />
            <div className="frertboard-controls">
                <label>
                    Frets:
                    <input
                        type="number"
                        disabled={quizStarted}
                        value={frets}
                        min={minFrets}
                        max={maxFrets}
                        onChange={(e) => {
                            const value = Number(e.target.value);
                            if (value >= minFrets && value <= maxFrets) {
                                setFrets(value);
                            }
                        }}
                    />
                </label>
                <label>
                    Strings:
                    <select
                        value={tuning.strings}
                        disabled={quizStarted}
                        onChange={(e) => {
                            const stringCount = Number(e.target.value);
                            const tunings = TUNINGS_BY_STRING_COUNT.get(stringCount)!;
                            setTuning(tunings[0]);
                        }}
                    >
                        {stringCountSelection.map((count) => (
                            <option key={count} value={count}>
                                {count}
                            </option>
                        ))}
                    </select>
                </label>
                <label>
                    Tuning:
                    <select
                        value={tuning.name}
                        disabled={quizStarted}
                        onChange={(e) => {
                            const selectedTuning = TUNINGS_BY_STRING_COUNT.get(tuning.strings)!.find(
                                (t) => t.name === e.target.value
                            );
                            if (selectedTuning) {
                                setTuning(selectedTuning);
                            }
                        }}
                    >
                        {STRING_TUNINGS.filter((t) => t.strings === tuning.strings).map((t) => (
                            <option key={t.name} value={t.name}>
                                {t.name} - {t.notes.map((n) => n.pitchClass).join(', ')}
                            </option>
                        ))}
                    </select>
                </label>
                <label>
                    Match Octave:
                    <input type="checkbox" checked={matchOctave} onChange={(e) => setMatchOctave(e.target.checked)} />
                </label>
            </div>
            <div className="quiz-controls">
                <button onClick={startStopQuiz}>{quizStarted ? 'Stop Quiz' : 'Start Quiz'}</button>
                <button onClick={newNote} disabled={!hasCorrectAnswer}>
                    New note
                </button>
                {quizStarted && (
                    <div className="quiz-answers">
                        Select the correct note{matchOctave ? ' and octave' : ''}:
                        <div className="note-option-buttons">
                            {PITCH_CLASSES_SHARPS.map((note) => (
                                <button key={note} onClick={() => handlePitchAnswer(note)}>
                                    {note}
                                </button>
                            ))}
                        </div>
                        {matchOctave && (
                            <div className="octave-option-buttons">
                                {OCTAVES.map((octave) => (
                                    <button key={octave} onClick={() => handleOctaveAnswer(octave)}>
                                        {octave}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
