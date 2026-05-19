const { analyzeComplaint } = require('../services/aiService');

// @desc    Analyze a complaint directly (without saving)
// @route   POST /api/ai/analyze
// @access  Private
exports.analyzeComplaintDirect = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      res.status(400);
      return next(new Error('Please provide title and description'));
    }

    const aiAnalysis = await analyzeComplaint(`${title}. ${description}`);

    res.status(200).json({
      success: true,
      data: aiAnalysis,
    });
  } catch (error) {
    next(error);
  }
};
