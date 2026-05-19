const { check, validationResult } = require('express-validator');

exports.complaintValidator = [
  check('title', 'Complaint title is required').not().isEmpty(),
  check('description', 'Complaint description is required').not().isEmpty(),
  check('category', 'Category is required').not().isEmpty(),
  check('location', 'Location is required').not().isEmpty(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg, errors: errors.array() });
    }
    next();
  }
];
