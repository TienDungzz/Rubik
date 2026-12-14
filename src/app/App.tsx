import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from '../features/home/HomePage';
import PlayPage from '../features/play/PlayPage';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/play" element={<PlayPage />} />
            </Routes>
        </Router>
    );
}

export default App;
