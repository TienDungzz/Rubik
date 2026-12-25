import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GuidesHubPage from '../features/guides/GuidesHubPage';
import PuzzleGuidePage from '../features/guides/PuzzleGuidePage';
import HomePage from '../features/home/HomePage';
import PlayPage from '../features/play/PlayPage';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/play" element={<PlayPage />} />
                <Route path="/guides" element={<GuidesHubPage />} />
                <Route path="/guides/:puzzleSlug" element={<PuzzleGuidePage />} />
            </Routes>
        </Router>
    );
}

export default App;
