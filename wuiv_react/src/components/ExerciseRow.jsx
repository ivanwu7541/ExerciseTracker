import { useNavigate } from 'react-router-dom';

function ExerciseRow({ exercise }) {
    const navigate = useNavigate();

    const deleteExercise = async () => {
        await fetch(`/exercises/${exercise._id}`, { method: 'DELETE' });
        window.location.reload();
    };

    return (
        <tr>
            <td>{exercise.name}</td>
            <td>{exercise.reps}</td>
            <td>{exercise.weight}</td>
            <td>{exercise.unit}</td>
            <td>{exercise.date}</td>
            <td>
                <button onClick={() => navigate(`/edit-exercise/${exercise._id}`)}>Edit</button>
                <button onClick={deleteExercise}>Delete</button>
            </td>
        </tr>
    );
}

export default ExerciseRow;