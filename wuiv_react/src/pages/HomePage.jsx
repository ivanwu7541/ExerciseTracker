import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ExerciseTable from '../components/ExerciseTable';

function HomePage({ setExerciseToEdit }) {
    const [exercises, setExercises] = useState([]);
    const navigate = useNavigate();

    const loadExercises = async () => {
        const response = await fetch('/exercises');
        const data = await response.json();
        setExercises(data);
    };

    useEffect(() => {
        loadExercises();
    }, []);

    const onDeleteExercise = async (_id) => {
        const response = await fetch(`/exercises/${_id}`, { method: 'DELETE' });
        if (response.status === 204) {
            setExercises(exercises.filter(exercise => exercise._id !== _id));
        } else {
            console.error(`Failed to delete exercise with _id = ${_id}, status code = ${response.status}`);
        }
    };

    const onEditExercise = (exercise) => {
        setExerciseToEdit(exercise);  
        navigate(`/edit-exercise/${exercise._id}`, { state: { exercise } });  
    };

    return (
        <div>
            <h2>Exercise List</h2>
            <ExerciseTable exercises={exercises} onDelete={onDeleteExercise} onEdit={onEditExercise} />
        </div>
    );
}

export default HomePage;