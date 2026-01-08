const Evaluation = require('../models/evaluationModel');

class EvaluationService {
    static async createEvaluation(data) {
        return await Evaluation.create(data);
    }
}
module.exports = EvaluationService;
