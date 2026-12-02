import { STRING_TUNINGS } from '../../../lib/utils/consts';
import { Fretboard } from './Fretboard';

export function FretboardQuiz() {
    return <Fretboard tuning={STRING_TUNINGS[0]} />;
}
