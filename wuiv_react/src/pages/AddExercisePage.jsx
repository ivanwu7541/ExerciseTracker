import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddExercisePage() {
    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [unit, setUnit] = useState('kgs');
    const [date, setDate] = useState('');
    const navigate = useNavigate();

    // Adds exercise as long as the input is valid
    const addExercise = async () => {
        const newExercise = { name, reps, weight, unit, date };
        const response = await fetch('/exercises', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newExercise),
        });

        if (response.status === 201) {
            alert('Exercise added!');
            navigate('/');
        } else {
            alert('Failed to add exercise.');
        }
    };

    return (
        <div>
            <h1>Add Exercise</h1>
            <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <input type="number" placeholder="Reps" value={reps} onChange={e => setReps(Number(e.target.value))} />
            <input type="number" placeholder="Weight" value={weight} onChange={e => setWeight(Number(e.target.value))} />
            <select value={unit} onChange={e => setUnit(e.target.value)}>
                <option value="kgs">kgs</option>
                <option value="lbs">lbs</option>
            </select>
            <input type="text" placeholder="MM-DD-YY" value={date} onChange={e => setDate(e.target.value)} />
            <button onClick={addExercise}>Add</button>
        </div>
    );
}

export default AddExercisePage;