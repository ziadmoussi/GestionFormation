const TrainingService = require('../services/trainingService');
const { validationResult } = require('express-validator');

exports.getAllTrainings = async (req, res) => {
    try {
        const trainings = await TrainingService.getAllTrainings(req.query);
        res.json(trainings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getTrainingById = async (req, res) => {
    try {
        const training = await TrainingService.getTrainingById(req.params.id);
        res.json(training);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.createTraining = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        console.log('Creating training with data:', req.body);
        const training = await TrainingService.createTraining(req.body);
        console.log('Training created successfully:', training);
        res.status(201).json(training);
    } catch (error) {
        console.error('Error creating training:', error.message);
        console.error('Stack trace:', error.stack);
        res.status(500).json({ message: error.message });
    }
};

exports.updateTraining = async (req, res) => {
    try {
        const training = await TrainingService.updateTraining(req.params.id, req.body);
        res.json(training);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteTraining = async (req, res) => {
    try {
        await TrainingService.deleteTraining(req.params.id);
        res.json({ message: 'Training removed' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
