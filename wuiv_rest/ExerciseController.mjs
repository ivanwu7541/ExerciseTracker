import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exerciseModel.mjs';

const app = express();
app.use(express.json());

const PORT = process.env.PORT;

// If the exercise does not pass the following checks, return False
const isValidExercise = (exercise) => {
    const requiredKeys = ["name", "reps", "weight", "unit", "date"];
    const validUnits = ["kgs", "lbs"];
    const dateRegex = /^\d{2}-\d{2}-\d{2}$/;

    const exerciseKeys = Object.keys(exercise);
    if (exerciseKeys.length !== requiredKeys.length || !exerciseKeys.every(key => requiredKeys.includes(key))) {
        return false;
    }

    if (typeof exercise.name !== "string" || exercise.name.trim().length === 0) {
        return false;
    }
    if (!Number.isInteger(exercise.reps) || exercise.reps <= 0) {
        return false;
    }
    if (!Number.isInteger(exercise.weight) || exercise.weight <= 0) {
        return false;
    }
    if (!validUnits.includes(exercise.unit)) {
        return false;
    }
    if (typeof exercise.date !== "string" || !dateRegex.test(exercise.date)) {
        return false;
    }

    return true;
};

// Create new exercise
app.post('/exercises', asyncHandler(async (req, res) => {
    if (!isValidExercise(req.body)) {
        return res.status(400).json({ "Error": "Invalid request" });
    }
    const newExercise = await exercises.createExercise(req.body);
    res.status(201).json(newExercise);
}));

// Get all exercises
app.get('/exercises', asyncHandler(async (req, res) => {
    const exerciseList = await exercises.getAllExercises();
    res.status(200).json(exerciseList);
}));

// Get exercise by id
app.get('/exercises/:id', asyncHandler(async (req, res) => {
    const exercise = await exercises.getExerciseById(req.params.id);
    if (!exercise) 
        return res.status(404).json({ "Error": "Not found" });
    
    res.status(200).json(exercise);
}));

// Update exercise
app.put('/exercises/:id', asyncHandler(async (req, res) => {
    if (!isValidExercise(req.body)) {
        return res.status(400).json({ "Error": "Invalid request" });
    }

    const updatedExercise = await exercises.updateExercise(req.params.id, req.body);
    if (!updatedExercise) 
        return res.status(404).json({ "Error": "Not found" });

    res.status(200).json(updatedExercise);
}));

// Delete exercise by id
app.delete('/exercises/:id', asyncHandler(async (req, res) => {
    const deletedExercise = await exercises.deleteExercise(req.params.id);
    if (!deletedExercise) 
        return res.status(404).json({ "Error": "Not found" });

    res.status(204).send();
}));

app.listen(PORT, async () => {
    await exercises.connect();
    console.log(`Server listening on port ${PORT}...`);
});
