const express = require('express');
const { check } = require('express-validator');
const {
    getAllSessions,
    getSessionById,
    createSession,
    updateSession,
    deleteSession
} = require('../controllers/sessionController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', getAllSessions);
router.get('/:id', getSessionById);

router.post(
    '/',
    [protect, authorize('Admin', 'Assistant'), [
        check('training_id', 'Training is required').not().isEmpty(),
        check('trainer_id', 'Trainer is required').not().isEmpty(),
        check('start_date', 'Start date is required').not().isEmpty(),
        check('end_date', 'End date is required').not().isEmpty()
    ]],
    createSession
);

router.put('/:id', [protect, authorize('Admin', 'Assistant')], updateSession);
router.delete('/:id', [protect, authorize('Admin')], deleteSession);

module.exports = router;
