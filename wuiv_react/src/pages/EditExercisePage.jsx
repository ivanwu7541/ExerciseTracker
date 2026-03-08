import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditExercisePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [exercise, setExercise] = useState(null);
    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [unit, setUnit] = useState('lbs');
    const [date, setDate] = useState('');

    // Gets exercise data from specific id
    useEffect(() => {
        const fetchExercise = async () => {
            try {
                const response = await fetch(`/exercises/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setExercise(data);
                    setName(data.name);
                    setReps(data.reps);
                    setWeight(data.weight);
                    setUnit(data.unit);
                    setDate(data.date);
                } else {
                    alert('Error: Exercise not found.');
                    navigate('/');
                }
            } catch (error) {
                alert('Error fetching exercise.');
                navigate('/');
            }
        };
        fetchExercise();
    }, [id, navigate]);

    // Update the exercise datas, as long as it is valid
    const updateExercise = async () => {
        const dateRegex = /^\d{2}-\d{2}-\d{2}$/;
        if (!dateRegex.test(date)) {
            alert('Invalid date format! Please enter as MM-DD-YY.');
            return;
        }

        const updatedExercise = { name, reps, weight, unit, date };

        try {
            const response = await fetch(`/exercises/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedExercise),
            });

            if (response.ok) {
                alert('Exercise updated successfully!');
                navigate('/');
            } else {
                alert('Failed to update exercise.');
            }
        } catch (error) {
            alert('Error: Could not update exercise.');
        }
    };

    return (
        <div>
            <h2>Edit Exercise</h2>
            <form onSubmit={(e) => { e.preventDefault(); updateExercise(); }}>
                <label>Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

                <label>Reps:</label>
                <input type="number" value={reps} onChange={(e) => setReps(Number(e.target.value))} required />

                <label>Weight:</label>
                <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} required />

                <label>Unit:</label>
                <select value={unit} onChange={(e) => setUnit(e.target.value)} required>
                    <option value="lbs">lbs</option>
                    <option value="kgs">kgs</option>
                </select>

                <label>Date:</label>
                <input type="text" value={date} onChange={(e) => setDate(e.target.value)} placeholder="MM-DD-YY" required/>

                <button type="submit">Save Changes</button>
            </form>
        </div>
    );
}

export default EditExercisePage;