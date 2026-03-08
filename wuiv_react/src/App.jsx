import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AddExercisePage from './pages/AddExercisePage';
import EditExercisePage from './pages/EditExercisePage';
import Navigation from './components/Navigation';
import './App.css';

function App() {
    const appName = "Exercise Tracker";
    const [exerciseToEdit, setExerciseToEdit] = useState(null);

    return (
        <div className="app">
            <Router>
                <header>
                    <h1 className="header">{appName}</h1>
                    <p className="desc">Keep track of your exercises!</p>
                </header>
                <Navigation />
                <Routes>
                    <Route path="/" element={<HomePage setExerciseToEdit={setExerciseToEdit} />} />
                    <Route path="/add-exercise" element={<AddExercisePage />} />
                    <Route path="/edit-exercise/:id" element={<EditExercisePage exerciseToEdit={exerciseToEdit} />} />
                    </Routes>
            </Router>

            <footer className="footer">
                <p>© 2024 Oregon State University</p>
            </footer>
        </div>
    );
}
export default App;
