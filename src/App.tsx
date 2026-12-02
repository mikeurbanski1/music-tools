import * as Tabs from '@radix-ui/react-tabs';

import './App.css';

import { FretboardQuiz } from './components/tabs/fretboard-quiz/FretboardQuiz';
import { TabTwo } from './components/tabs/TabTwo';

function App() {
    return (
        <div className="App">
            <Tabs.Root className="tabs" defaultValue="tab-one" orientation="horizontal">
                <Tabs.List className="tabs-list" aria-label="Tools">
                    <Tabs.Trigger className="tabs-trigger" value="tab-one">
                        Fretboard note quiz
                    </Tabs.Trigger>
                    <Tabs.Trigger className="tabs-trigger" value="tab-two">
                        Tab 2
                    </Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content className="tabs-content" value="tab-one">
                    <FretboardQuiz />
                </Tabs.Content>
                <Tabs.Content className="tabs-content" value="tab-two">
                    <TabTwo />
                </Tabs.Content>
            </Tabs.Root>
        </div>
    );
}

export default App;
