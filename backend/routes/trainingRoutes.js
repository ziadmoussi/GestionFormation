const express = require('express');
const { check } = require('express-validator');
const {
    getAllTrainings,
    getTrainingById,
    createTraining,
    updateTraining,
    deleteTraining
} = require('../controllers/trainingController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', getAllTrainings);
router.get('/:id', getTrainingById);

router.post(
    '/',
    [protect, authorize('Admin'), [
        check('titre', 'Titre is required').not().isEmpty(),
        check('nb_heures', 'Hours must be a number').optional().isNumeric(),
        check('cout', 'Cost must be a number').optional().isNumeric()
    ]],
    createTraining
);

router.put('/:id', [protect, authorize('Admin')], updateTraining);
router.delete('/:id', [protect, authorize('Admin')], deleteTraining);

module.exports = router;
