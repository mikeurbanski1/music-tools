import { STRING_TUNINGS } from '../../../lib/utils/consts';
import { InteractiveFretboard } from './InteractiveFretboard';

export function FretboardQuiz() {
    return <InteractiveFretboard tuning={STRING_TUNINGS[0]} />;
}
