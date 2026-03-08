import mongoose from 'mongoose';
import 'dotenv/config';

let connection = undefined;

// Connect to MongoDB
async function connect() {
    try {
        await mongoose.connect(process.env.MONGODB_CONNECT_STRING);
        connection = mongoose.connection;
        console.log("Successfully connected to MongoDB using Mongoose!");
    } catch (err) {
        console.log(err);
        throw Error(`Could not connect to MongoDB: ${err.message}`);
    }
}

const exerciseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    reps: { type: Number, required: true, min: 1 },
    weight: { type: Number, required: true, min: 1 },
    unit: { type: String, required: true, enum: ['kgs', 'lbs'] },
    date: { type: String, required: true, match: /^\d{2}-\d{2}-\d{2}$/ }
});

const Exercise = mongoose.model('Exercise', exerciseSchema);

// Create exercise
async function createExercise(data) {
    return await Exercise.create(data);
}

// Get all exercises
async function getAllExercises() {
    return await Exercise.find();
}

// Get exercise by id
async function getExerciseById(id) {
    return await Exercise.findById(id);
}

// Update exercise
async function updateExercise(id, data) {
    const allowedFields = ["name", "reps", "weight", "unit", "date"];
    const dataKeys = Object.keys(data);

    // Checks if update is valid
    if (dataKeys.length !== allowedFields.length || !dataKeys.every(key => allowedFields.includes(key))) {
        throw new Error("Invalid update request");
    }

    return await Exercise.findByIdAndUpdate(id, data, { new: true });
}

// Delete Exercise
async function deleteExercise(id) {
    return await Exercise.findByIdAndDelete(id);
}

export { connect, createExercise, getAllExercises, getExerciseById, updateExercise, deleteExercise };