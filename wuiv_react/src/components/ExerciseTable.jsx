import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash } from 'react-icons/fa';

function ExerciseTable({ exercises, onDelete, setExerciseToEdit }) {
    const navigate = useNavigate();

    return (
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Reps</th>
                    <th>Weight</th>
                    <th>Unit</th>
                    <th>Date</th>
                    <th>Edit</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {exercises.map((exercise) => (
                    <tr key={exercise._id}>
                        <td>{exercise.name}</td>
                        <td>{exercise.reps}</td>
                        <td>{exercise.weight}</td>
                        <td>{exercise.unit}</td>
                        <td>{exercise.date}</td>
                        <td>
                            <FaEdit 
                                onClick={() => navigate(`/edit-exercise/${exercise._id}`)}
                            />
                        </td>
                        <td>
                            <FaTrash 
                                onClick={() => onDelete(exercise._id)} 
                            />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default ExerciseTable;