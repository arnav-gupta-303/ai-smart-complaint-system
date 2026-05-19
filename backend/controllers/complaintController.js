const Complaint = require('../models/Complaint');
const { analyzeComplaint } = require('../services/aiService');

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private
exports.getComplaints = async (req, res, next) => {
  try {
    let query = {};
    // If not admin, only show user's own complaints
    if (req.user.role !== 'admin') {
      query.user = req.user.id;
    }

    const complaints = await Complaint.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single complaint
// @route   GET /api/complaints/:id
// @access  Private
exports.getComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('user', 'name email');

    if (!complaint) {
      res.status(404);
      return next(new Error('Complaint not found'));
    }

    // Check authorization
    if (complaint.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(401);
      return next(new Error('Not authorized to access this complaint'));
    }

    res.status(200).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add complaint
// @route   POST /api/complaints
// @access  Private
exports.addComplaint = async (req, res, next) => {
  try {
    req.body.user = req.user.id;
    req.body.name = req.user.name;
    req.body.email = req.user.email;

    const { title, description, category, location } = req.body;

    // Call AI Service to analyze the complaint
    const aiAnalysis = await analyzeComplaint(`${title}. ${description}`);

    const newComplaintData = {
      ...req.body,
      aiPriority: aiAnalysis.priority || 'Medium',
      aiDepartment: aiAnalysis.department || 'General',
      aiSummary: aiAnalysis.summary || '',
      aiResponse: aiAnalysis.response || ''
    };

    const complaint = await Complaint.create(newComplaintData);

    res.status(201).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id
// @access  Private (Admin or specific roles might be required usually, but making it general for exam purpose, restricting by user/admin)
exports.updateComplaint = async (req, res, next) => {
  try {
    let complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      res.status(404);
      return next(new Error('Complaint not found'));
    }

    // Check authorization (Only admin or owner can update, usually only admin updates status)
    if (complaint.user.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(401);
      return next(new Error('Not authorized to update this complaint'));
    }

    complaint = await Complaint.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete complaint
// @route   DELETE /api/complaints/:id
// @access  Private
exports.deleteComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      res.status(404);
      return next(new Error('Complaint not found'));
    }

    // Check authorization
    if (complaint.user.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(401);
      return next(new Error('Not authorized to delete this complaint'));
    }

    await complaint.deleteOne();

    res.status(200).json({
      success: true,
      data: {},
      message: 'Complaint deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Search complaint by location
// @route   GET /api/complaints/search?location=Ghaziabad
// @access  Private
exports.searchComplaints = async (req, res, next) => {
  try {
    const { location } = req.query;
    
    let query = {
      location: { $regex: location, $options: 'i' } // Case-insensitive search
    };

    if (req.user.role !== 'admin') {
      query.user = req.user.id;
    }

    const complaints = await Complaint.find(query);

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Filter by category
// @route   GET /api/complaints/filter?category=Water Supply
// @access  Private
exports.filterComplaints = async (req, res, next) => {
  try {
    const { category } = req.query;
    
    let query = { category };

    if (req.user.role !== 'admin') {
      query.user = req.user.id;
    }

    const complaints = await Complaint.find(query);

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};
