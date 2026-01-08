const express = require('express');
const { getAllTrainers, getTrainerById, createTrainer, updateTrainer, deleteTrainer } = require('../controllers/trainerController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', getAllTrainers);
router.get('/:id', getTrainerById);
router.post('/', [protect, authorize('Admin')], createTrainer);
router.put('/:id', [protect, authorize('Admin')], updateTrainer);
router.delete('/:id', [protect, authorize('Admin')], deleteTrainer);

module.exports = router;
