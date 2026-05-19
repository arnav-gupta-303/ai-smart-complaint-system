const express = require('express');
const {
  getComplaints,
  getComplaint,
  addComplaint,
  updateComplaint,
  deleteComplaint,
  searchComplaints,
  filterComplaints
} = require('../controllers/complaintController');
const { protect } = require('../middleware/authMiddleware');
const { complaintValidator } = require('../validators/complaintValidator');

const router = express.Router();

// Apply protection to all complaint routes
router.use(protect);

router.get('/search', searchComplaints);
router.get('/filter', filterComplaints);

router
  .route('/')
  .get(getComplaints)
  .post(complaintValidator, addComplaint);

router
  .route('/:id')
  .get(getComplaint)
  .put(updateComplaint)
  .delete(deleteComplaint);

module.exports = router;
