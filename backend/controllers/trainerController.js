const TrainerService = require('../services/trainerService');

exports.getAllTrainers = async (req, res) => {
    try {
        console.log("Controller: getAllTrainers called");
        const trainers = await TrainerService.getAllTrainers();
        console.log("Controller: trainers found:", trainers.length);
        res.json(trainers);
    } catch (error) {
        console.error("Controller Error:", error);
        res.status(500).json({ message: error.message });
    }
};

exports.getTrainerById = async (req, res) => {
    try {
        const trainer = await TrainerService.getTrainerById(req.params.id);
        res.json(trainer);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.createTrainer = async (req, res) => {
    try {
        const trainer = await TrainerService.createTrainer(req.body);
        res.status(201).json(trainer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateTrainer = async (req, res) => {
    try {
        const trainer = await TrainerService.updateTrainer(req.params.id, req.body);
        res.json(trainer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteTrainer = async (req, res) => {
    try {
        await TrainerService.deleteTrainer(req.params.id);
        res.json({ message: 'Trainer removed' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
