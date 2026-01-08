const EvaluationService = require('../services/evaluationService');

exports.createEvaluation = async (req, res) => {
    try {
        const evaluation = await EvaluationService.createEvaluation(req.body);
        res.status(201).json({ id: evaluation, message: 'Evaluation submitted' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
