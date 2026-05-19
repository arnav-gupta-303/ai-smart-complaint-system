const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please add a complaint title'],
    },
    description: {
      type: String,
      required: [true, 'Please add a complaint description'],
    },
    category: {
      type: String,
      required: true,
      enum: ['Water Supply', 'Electricity', 'Garbage', 'Road Damage', 'Internet', 'Other'],
      default: 'Other',
    },
    location: {
      type: String,
      required: [true, 'Please add a location'],
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'],
      default: 'Pending',
    },
    aiPriority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium',
    },
    aiDepartment: {
      type: String,
      default: 'General',
    },
    aiSummary: {
      type: String,
    },
    aiResponse: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Complaint', complaintSchema);
